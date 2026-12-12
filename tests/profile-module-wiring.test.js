import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const read=path=>readFile(new URL('../'+path,import.meta.url),'utf8');
test('profile binding and study records share one DB module instance and cached import',async()=>{
 const [profile,app,index,worker]=await Promise.all(['src/profile-ui.js','src/app.js','index.html','service-worker.js'].map(read));
 const db=s=>s.match(/from\s*['"](\.\/db\.js\?v=\d+)['"]/)?.[1];
 assert.ok(db(profile));assert.equal(db(profile),db(app));assert.ok(worker.includes('./src/'+db(app).slice(2)));
 const ui=index.match(/\.\/src\/profile-ui\.js\?v=\d+/)?.[0];assert.ok(ui);assert.ok(worker.includes(ui));
});
