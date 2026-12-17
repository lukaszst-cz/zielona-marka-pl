import test from 'node:test';
import assert from 'node:assert/strict';
import { forwardArchive, rewriteArchivePage } from '../app/studio/archive-proxy.mjs';
import { github, archivePlan } from '../app/studio/archive-storage.mjs';

const origin='https://zielona-marka.pl';
const owner={email:'admin@example.test'};
const token='test-token';
const revision='a'.repeat(40);
const phase=()=>({images:[]});
const projects=[{id:'sample',name:'Sample',phases:{a:phase(),b:phase(),c:phase()},history:[]}];
const request=(method='GET',headers={},body)=>new Request(origin+'/api/studio/archive/state',{method,headers,body});
const mock={page:async()=>"<script>fetch('/api/state')</script>",load:async()=>({revision,projects}),save:async data=>({revision,projects:data.projects})};
const makeApi=()=>mock;

test('archive endpoints deny unauthenticated access before reading storage',async()=>{
  for(const page of [true,false]){
    const response=await forwardArchive(request(),{page,owner:null,token,makeApi:()=>assert.fail('Private storage accessed')});
    assert.equal(response.status,403);
    assert.match(response.headers.get('cache-control'),/no-store/);
  }
});
test('archive uses the same session and keeps the existing interface private',async()=>{
  const response=await forwardArchive(request(),{page:true,owner,token,makeApi});
  assert.equal(response.status,200);
  assert.match(await response.text(),/fetch\('\/api\/studio\/archive\/state'\)/);
  assert.equal(response.headers.get('x-frame-options'),'SAMEORIGIN');
  assert.match(response.headers.get('cache-control'),/no-store/);
  assert.throws(()=>rewriteArchivePage('<html>unexpected</html>'));
});
test('archive writes require same origin and explicit request marker',async()=>{
  const body=JSON.stringify({revision,projects});
  for(const headers of [{'content-type':'application/json','origin':'https://other.example','x-archive-request':'1'},{'content-type':'application/json','origin':origin}]){
    const res=await forwardArchive(request('POST',headers,body),{page:false,owner,token,makeApi:()=>assert.fail('Unauthorized write')});
    assert.equal(res.status,403);
  }
  const headers={'content-type':'application/json','origin':origin,'x-archive-request':'1'};
  const res=await forwardArchive(request('POST',headers,body),{page:false,owner,token,makeApi});
  assert.equal(res.status,200);
  assert.deepEqual((await res.json()).projects,projects);
});
test('archive never loads data from a public repository',async()=>{
  const api=github(token,async()=>Response.json({private:false,full_name:'lukaszst-cz/zielona-marka-archiwum-projektow'}));
  await assert.rejects(api.load(),/prywatne/);
  await assert.rejects(api.page(),/prywatne/);
});
test('archive keeps existing history and rejects destructive updates',()=>{
  const previous=[{...projects[0],history:[{date:'2026-12-01',text:'existing entry'}]}];
  assert.throws(()=>archivePlan({revision,projects},'2026-12-16T00:00:00Z','event',previous),/histori/);
});


test('archive uses Workers-compatible manual redirects and refuses redirect responses',async()=>{
  for(const status of [301,302,303,307,308]){
    let calls=0;
    const api=github(token,async(url,options)=>{
      calls++;
      assert.equal(url,'https://api.github.com/repos/lukaszst-cz/zielona-marka-archiwum-projektow');
      assert.equal(options.redirect,'manual');
      assert.equal(options.headers.Authorization,'Bearer '+token);
      return new Response(null,{status,headers:{Location:'https://other.example/'}});
    });
    await assert.rejects(api.page(),error=>error.status===502);
    assert.equal(calls,1);
  }
});


test('owner receives a safe diagnostic for GitHub HTTP and transport errors',async()=>{
  for(const [fetcher,code] of [
    [async()=>new Response('private response test-token',{status:401}),'GH_REPO_401'],
    [async()=>{throw new TypeError('secret test-token')},'GH_REPO_TRANSPORT'],
    [async()=>new Response('not json test-token'),'GH_REPO_BODY']
  ]){
    for(const page of [true,false]){
      const res=await forwardArchive(request(),{page,owner,token,makeApi:()=>github(token,fetcher)});
      assert.equal(res.status,502);
      assert.match(res.headers.get('cache-control'),/no-store/);
      const body=await res.text();
      assert.match(body,new RegExp(code));
      assert.doesNotMatch(body,/test-token|private response|secret/);
    }
  }
});

test('missing token and incompatible archive client have distinct diagnostics',async()=>{
  const missing=await forwardArchive(request(),{page:true,owner,token:''});
  assert.equal(missing.status,503);
  assert.match(await missing.text(),/ARCHIVE_TOKEN/);
  const invalid=await forwardArchive(request(),{page:true,owner,token,makeApi:()=>({...mock,page:async()=>'<html>private content</html>'})});
  assert.equal(invalid.status,502);
  const body=await invalid.text();
  assert.match(body,/ARCHIVE_REWRITE/);
  assert.doesNotMatch(body,/private content/);
  const denied=await forwardArchive(request(),{page:true,owner:null,token:''});
  assert.equal(denied.status,403);
  assert.doesNotMatch(await denied.text(),/ARCHIVE_TOKEN/);
});
