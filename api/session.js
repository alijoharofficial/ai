'use strict';

const crypto = require('crypto');

function b64url(buf) {
  return buf.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
}

function verifyToken(token, secret) {
  if (!token || typeof token !== 'string') return false;
  const parts = token.split('.');
  if (parts.length !== 3) return false;

  const [header, payload, sig] = parts;
  const signing = `${header}.${payload}`;
  const expectedSig = b64url(
    crypto.createHmac('sha256', secret).update(signing).digest()
  );

  // Constant-time comparison of signatures
  if (sig.length !== expectedSig.length) return false;
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return false;

  // Verify expiry
  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64').toString('utf8'));
    if (!decoded.exp || Math.floor(Date.now() / 1000) > decoded.exp) return false;
    if (decoded.sub !== 'admin') return false;
  } catch {
    return false;
  }

  return true;
}

function getSessionToken(req) {
  const cookieHeader = req.headers.cookie || '';
  const match = cookieHeader.match(/(?:^|;\s*)aj_session=([^;]+)/);
  return match ? match[1] : null;
}

export default function handler(req, res) {
  const sessionSecret = process.env.SESSION_SECRET;
  if (!sessionSecret) {
    return res.status(500).json({ error: 'Server misconfiguration' });
  }

  const token = getSessionToken(req);
  if (!verifyToken(token, sessionSecret)) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  return res.status(200).json({ ok: true });
}
