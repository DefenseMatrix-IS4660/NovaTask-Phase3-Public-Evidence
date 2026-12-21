// Runtime checks on a local copy of main (no code changed). Prints sanitized results only.
import { MongoMemoryReplSet } from 'mongodb-memory-server';
import crypto from 'node:crypto';
const db = await MongoMemoryReplSet.create({ replSet: { count: 1 } });
Object.assign(process.env, {
  VERCEL: '1', NODE_ENV: 'test', MONGODB_URI: db.getUri('evidence'), GOOGLE_CLIENT_ID: 'x',
  JWT_ACCESS_SECRET: crypto.randomBytes(32).toString('base64'), JWT_REFRESH_SECRET: crypto.randomBytes(32).toString('base64'),
  OTP_HMAC_KEY: crypto.randomBytes(32).toString('base64'),
});
const { default: app } = await import('./server.js');
const { default: User } = await import('./models/User.js');
const { default: UserSettings } = await import('./models/UserSettings.js');
const { default: Task } = await import('./models/Task.js');
const { generateAccessToken } = await import('./utils/jwt.js');
const server = app.listen(0); const base = `http://127.0.0.1:${server.address().port}`;
const user = await User.create({ name: 'Evidence User', email: 'registered.user@example.com', isVerified: true });
await UserSettings.create({ user: user._id });
const task = await Task.create({ user: user._id, title: 'Evidence task' });
const auth = { authorization: `Bearer ${generateAccessToken(user)}` };
const call = async (method, path, body, headers = {}) => {
  const res = await fetch(base + path, { method, headers: { 'content-type': 'application/json', ...headers }, body: body ? JSON.stringify(body) : undefined });
  const text = await res.text();
  return { status: res.status, body: text.length > 300 ? text.slice(0, 300) + ' ...' : text };
};
const out = {};
const rnd = 'rlctcefhkeadthzaejdajpvexgjcdswphsslsf';
out.rule43_task_status_attack = await call('PUT', `/api/tasks/${task._id}`, { status: `webapps/${task._id}` }, auth);
out.rule43_task_status_random = await call('PUT', `/api/tasks/${task._id}`, { status: rnd }, auth);
out.rule43_settings_theme_attack = await call('PUT', '/api/users/settings', { theme: 'settings' }, auth);
out.rule43_settings_theme_random = await call('PUT', '/api/users/settings', { theme: rnd }, auth);
out.t15_repeated_filter = await call('GET', '/api/tasks?status=todo&status=done', null, auth);
out.t15_array_filter = await call('GET', '/api/tasks?status[]=todo', null, auth);
out.t15_array_search = await call('GET', '/api/tasks?search[]=a&search[]=b', null, auth);
// No SMTP is configured here, so email sending fails for any account that would get a code
out.t21_send_otp_registered_send_fails = await call('POST', '/api/auth/login/send-otp', { email: 'registered.user@example.com' });
out.t21_send_otp_unknown = await call('POST', '/api/auth/login/send-otp', { email: 'unknown.person@example.com' });
out.t21_register_existing_unverified_send_fails = await (async () => { await User.create({ name: 'Pending', email: 'pending.user@example.com' }); return call('POST', '/api/auth/register', { name: 'Pending', email: 'pending.user@example.com' }); })();
out.t21_register_verified_existing = await call('POST', '/api/auth/register', { name: 'Evidence User', email: 'registered.user@example.com' });
console.log(JSON.stringify(out, null, 2));
server.close(); const m = await import('mongoose'); await m.default.disconnect(); await db.stop(); process.exit(0);
