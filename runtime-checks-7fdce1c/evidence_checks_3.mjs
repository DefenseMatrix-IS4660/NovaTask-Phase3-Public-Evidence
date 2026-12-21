// T19: the lifetime of a code issued by the real handler. No code value is printed.
import { MongoMemoryServer } from 'mongodb-memory-server';
import crypto from 'node:crypto';
const db = await MongoMemoryServer.create();
Object.assign(process.env, { VERCEL: '1', NODE_ENV: 'test', MONGODB_URI: db.getUri('evidence3'), GOOGLE_CLIENT_ID: 'x',
  JWT_ACCESS_SECRET: crypto.randomBytes(32).toString('base64'), JWT_REFRESH_SECRET: crypto.randomBytes(32).toString('base64'), OTP_HMAC_KEY: crypto.randomBytes(32).toString('base64') });
const { default: app } = await import('./server.js');
const { default: User } = await import('./models/User.js');
const server = app.listen(0); const base = `http://127.0.0.1:${server.address().port}`;
await User.create({ name: 'Life Check', email: 'life.check@example.com', isVerified: true });
const before = Date.now();
const res = await fetch(base + '/api/auth/login/send-otp', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email: 'life.check@example.com' }) });
const after = Date.now();
const stored = await User.findOne({ email: 'life.check@example.com' }).select('+otp.verifier +otp.expiresAt');
const lifeMs = new Date(stored.otp.expiresAt).getTime() - before;
console.log(JSON.stringify({ send_status: res.status, note: 'no SMTP here, so sending fails after the code is stored', verifier_stored: Boolean(stored.otp.verifier), lifetime_seconds_from_request: Math.round(lifeMs / 1000), request_ms: after - before }, null, 2));
server.close(); const m = await import('mongoose'); await m.default.disconnect(); await db.stop(); process.exit(0);
