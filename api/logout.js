'use strict';

export default function handler(req, res) {
  // Clear the session cookie by setting Max-Age=0
  res.setHeader(
    'Set-Cookie',
    'aj_session=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0'
  );
  return res.status(200).json({ ok: true });
}
