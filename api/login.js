'use strict';

const crypto = require('crypto');

// In-memory brute-force tracker (resets on cold start, acceptable for this use case)
const attempts = new Map(); // ip -> { count, resetAt }
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const LOCKOUT_DELAY_MS = 2000;

function getClientIp(req) {
  return (
    req.headers['x-forwarded-for']?.split(',')[0].trim() ||
    req.socket?.remoteAddress ||
    'unknown'
  );
}

function isRateLimited(ip) {
  const now = Date.now();
  const rec = attempts.get(ip);
  if (!rec || now > rec.resetAt) {
    return false;
  }
  return rec.count >= MAX_ATTEMPTS;
}

function recordAttempt(ip) {
  const now = Date.now();
  const rec = attempts.get(ip);
  if (!rec || now > rec.resetAt) {
    attempts.set(ip, { count: 1, resetAt: now + WINDOW_MS });
  } else {
    rec.count += 1;
  }
}

function clearAttempts(ip) {
  attempts.delete(ip);
}

function sha256(str) {
  return crypto.createHash('sha256').update(str, 'utf8').digest();
}

function timingSafeCompare(a, b) {
  // Compare two Buffers of equal length in constant time
  if (a.length !== b.length) {
    // Still run the compare to avoid timing leak on length difference,
    // then return false
    crypto.timingSafeEqual(a, a);
    return false;
  }
  return crypto.timingSafeEqual(a, b);
}

function b64url(buf) {
  return buf.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
}

function makeToken(secret) {
  const header = b64url(Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'AJT' })));
  const exp = Math.floor(Date.now() / 1000) + 7 * 24 * 3600; // 7 days
  const payload = b64url(Buffer.from(JSON.stringify({ sub: 'admin', exp })));
  const signing = `${header}.${payload}`;
  const sig = b64url(crypto.createHmac('sha256', secret).update(signing).digest());
  return `${signing}.${sig}`;
}

export default async function handler(req, res) {
  // No CORS headers — same-origin only
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const ip = getClientIp(req);

  if (isRateLimited(ip)) {
    await new Promise(r => setTimeout(r, LOCKOUT_DELAY_MS));
    return res.status(429).json({ error: 'Too many attempts. Try again later.' });
  }

  const adminPass = process.env.Admin_Login;
  const sessionSecret = process.env.SESSION_SECRET;

  if (!adminPass || !sessionSecret) {
    return res.status(500).json({ error: 'Server misconfiguration' });
  }

  const { password } = req.body || {};
  if (typeof password !== 'string' || password.length === 0) {
    return res.status(400).json({ error: 'password required' });
  }

  const inputHash = sha256(password);
  const storedHash = sha256(adminPass);
  const match = timingSafeCompare(inputHash, storedHash);

  if (!match) {
    recordAttempt(ip);
    await new Promise(r => setTimeout(r, LOCKOUT_DELAY_MS));
    return res.status(401).json({ error: 'Incorrect password' });
  }

  clearAttempts(ip);

  const token = makeToken(sessionSecret);
  const maxAge = 7 * 24 * 3600;

  res.setHeader(
    'Set-Cookie',
    `aj_session=${token}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=${maxAge}`
  );
  return res.status(200).json({ ok: true });
}
