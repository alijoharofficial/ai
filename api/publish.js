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

  if (sig.length !== expectedSig.length) return false;
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return false;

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

export default async function handler(req, res) {
  // No CORS wildcard — same-origin only (no Access-Control-Allow-Origin header)
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  // Authenticate
  const sessionSecret = process.env.SESSION_SECRET;
  if (!sessionSecret) return res.status(500).json({ error: 'Server misconfiguration' });

  const token = getSessionToken(req);
  if (!verifyToken(token, sessionSecret)) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
  if (!GITHUB_TOKEN) {
    return res.status(500).json({ error: 'GITHUB_TOKEN not configured' });
  }

  // Validate payload shape
  const { posts } = req.body || {};
  if (!Array.isArray(posts)) {
    return res.status(400).json({ error: 'posts must be an array' });
  }
  if (posts.length > 1000) {
    return res.status(400).json({ error: 'Too many posts' });
  }
  for (const post of posts) {
    if (typeof post !== 'object' || post === null) {
      return res.status(400).json({ error: 'Each post must be an object' });
    }
    if (typeof post.id !== 'string' || typeof post.title !== 'string') {
      return res.status(400).json({ error: 'Each post must have id and title strings' });
    }
  }

  const GITHUB_OWNER = 'alijoharofficial';
  const GITHUB_REPO  = 'ai';
  const FILE_PATH    = 'data/posts.json';

  try {
    const apiUrl = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/contents/${FILE_PATH}`;
    const headers = {
      'Authorization': `token ${GITHUB_TOKEN}`,
      'Accept': 'application/vnd.github.v3+json',
      'Content-Type': 'application/json',
    };

    // Get current file SHA
    const getResp = await fetch(apiUrl, { headers });
    const getJson = await getResp.json();
    if (!getResp.ok) {
      return res.status(502).json({ error: 'Failed to read posts.json from GitHub', detail: getJson });
    }
    const sha = getJson.sha;

    // Encode and write
    const encoded = Buffer.from(JSON.stringify(posts, null, 2)).toString('base64');
    const putResp = await fetch(apiUrl, {
      method: 'PUT',
      headers,
      body: JSON.stringify({
        message: `Publish post: ${posts[posts.length - 1]?.title || 'update'}`,
        content: encoded,
        sha,
      }),
    });

    const putJson = await putResp.json();
    if (!putResp.ok) {
      return res.status(502).json({ error: 'Failed to write posts.json', detail: putJson });
    }

    return res.status(200).json({ ok: true, commit: putJson.commit?.sha });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}
