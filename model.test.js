import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeDesign,commit,createBranch,propose,approve,release,branch} from './model.js';
const f=(name,hash)=>({name,hash,size:3});
const change=(id,files=[])=>({id,label:id,date:'2026-12-30',files});
test('version history, isolated branches, approved integration and pinned release',()=>{
 const d=normalizeDesign({id:'d'});commit(d,'principal',change('v1',[f('body.f3d','hash1')]));createBranch(d,'variante','principal');commit(d,'variante',change('v2',[f('body.f3d','hash2')]));
 assert.equal(branch(d,'principal').head,'v1');assert.equal(d.versions.find(v=>v.id==='v1').files[0].hash,'hash1');propose(d,{id:'p',source:'variante',target:'principal'});approve(d,'p','2026-12-30');assert.equal(branch(d,'principal').head,'v2');release(d,{label:'1.0',branch:'principal',date:'2026-12-30'});commit(d,'principal',change('v3'));assert.equal(d.releases[0].commitId,'v2');assert.equal(d.versions[0].files[0].hash,'hash2');
});
test('divergent CAD branches require manual integration',()=>{const d=normalizeDesign({});commit(d,'principal',change('v1'));createBranch(d,'variante','principal');commit(d,'variante',change('v2'));commit(d,'principal',change('v3'));propose(d,{id:'p',source:'variante',target:'principal'});assert.throws(()=>approve(d,'p','2026-12-30'),/divergentes/);assert.equal(branch(d,'principal').head,'v3');});
test('legacy versions remain on main branch',()=>{const d=normalizeDesign({versions:[{id:'2'},{id:'1'}]});assert.equal(branch(d,'principal').head,'2');assert.deepEqual(d.versions[0].parentIds,['1']);});
