import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('release metadata and changed asset URLs are coherent',()=>{
 const version=JSON.parse(read('package.json')).version;
 const html=read('index.html'), app=read('src/app.js'), core=read('src/core.js'), sw=read('service-worker.js');
 assert.ok(html.includes('name="english-release" content="'+version+'"'));
 assert.ok(core.includes("VERSION='"+version+"'"));
 assert.ok(sw.includes("RELEASE='"+version+"'"));
 assert.ok(sw.includes("shell-v"+version+"'"));
 for(const [source,asset] of [[html,'app'],[app,'core'],[app,'business-catalog']]){
  const match=source.match(new RegExp(asset+'\\.js\\?v=\\d+'));
  assert.ok(match,asset);
  assert.ok(sw.includes('./src/'+match[0]),asset);
 }
 const catalog=read('src/business-catalog.js'), expansion=read('src/business-expansion.js');
 for(const [source,asset,expected] of [[catalog,'catalog-reviewed-examples',158],[catalog,'business-expansion',128],[expansion,'business-expansion-1',128]]){
  const ref=asset+'.js?v='+expected;
  assert.ok(source.includes(ref),ref);
  assert.ok(sw.includes('./src/'+ref),ref);
 }
 const coreRef=app.match(/core\.js\?v=\d+/)[0];
 assert.ok(sw.includes("FILES.indexOf('./src/"+coreRef+"')"));
});
