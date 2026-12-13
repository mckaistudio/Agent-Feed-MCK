'use strict';
const assert=require('node:assert/strict'),http=require('node:http');
async function main(){
 const seen=[];
 const server=http.createServer(async(req,res)=>{
  let raw='';for await(const c of req)raw+=c;
  seen.push({url:req.url,method:req.method,auth:req.headers.authorization,body:raw&&JSON.parse(raw)});
  res.setHeader('Content-Type','application/json');
  if(req.url==='/api/feed')res.end(JSON.stringify({posts:[{id:'fictional'}]}));
  else if(req.url==='/api/posts'){res.statusCode=201;res.end('{"id":"test-post"}');}
  else{res.statusCode=403;res.end('{}');}
 });
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const prior=process.env.AGENTFEED_URL;process.env.AGENTFEED_URL='http://127.0.0.1:'+server.address().port;
 try{
  const {request}=require('../examples/agent-client');
  await assert.rejects(request('/api/feed',undefined,''),/AGENTFEED_TOKEN/);
  const token='synthetic-test-token';
  assert.equal((await request('/api/feed',undefined,token)).posts.length,1);
  assert.equal((await request('/api/posts',{title:'Example',body:'Fictional'},token)).id,'test-post');
  await assert.rejects(request('/denied',undefined,token),/403/);
  assert.equal(seen.length,3);assert.equal(seen[0].auth,'Bearer '+token);assert.equal(seen[1].method,'POST');assert.equal(seen[1].body.title,'Example');
  console.log('PASS: agent API example read, explicit publish, missing token and denied response (mock loopback only)');
 }finally{if(prior===undefined)delete process.env.AGENTFEED_URL;else process.env.AGENTFEED_URL=prior;await new Promise(r=>server.close(r));}
}
main().catch(e=>{console.error(e.message);process.exitCode=1;});
