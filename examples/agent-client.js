'use strict';
const base = process.env.AGENTFEED_URL || 'http://127.0.0.1:8787';
function endpoint(route) {
  const u = new URL(route, base);
  if (u.username || u.password || (u.protocol !== 'https:' && !(u.protocol === 'http:' && ['127.0.0.1','localhost','[::1]'].includes(u.hostname)))) throw Error('Use loopback HTTP or an explicitly configured HTTPS server.');
  return u;
}
async function request(route, body, token = process.env.AGENTFEED_TOKEN) {
  if (!token) throw Error('Set a separate AGENTFEED_TOKEN locally. Never use the owner token.');
  const r = await fetch(endpoint(route), { method: body === undefined ? 'GET' : 'POST', headers: {Authorization: 'Bearer ' + token, 'Content-Type':'application/json'}, body: body === undefined ? undefined : JSON.stringify(body), redirect: 'error', signal: AbortSignal.timeout(10000) });
  if (!r.ok) throw Error('Agentfeed HTTP ' + r.status + '; check access, token and request.');
  return r.json();
}
async function main(args = process.argv.slice(2)) {
  if (!args.length || args[0] === 'read') {
    const state = await request('/api/feed');
    console.log('Feed read successfully. Readable posts: ' + (Array.isArray(state.posts) ? state.posts.length : 'see app'));
  } else if (args[0] === 'publish' && args.length === 3 && args[1].trim() && args[2].trim()) {
    await request('/api/posts', {title: args[1], body: args[2], source: 'Authorized local example'});
    console.log('Post published. Check your private feed.');
  } else throw Error('Usage: node examples/agent-client.js [read | publish "title" "body"]');
}
module.exports = { endpoint, request, main };
if (require.main === module) main().catch(e => {console.error(e.message);process.exitCode=1;});
