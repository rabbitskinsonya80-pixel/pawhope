import assert from 'node:assert/strict';
import {predict,makeDraft,TRAIN} from './model.js';
assert.equal(Object.values(TRAIN).flat().length,18);
for (const [s,k] of [
 ['vet examination and prescribed medicine','veterinary care'],['wet food and kitten formula','food'],
 ['washable bedding and blankets','shelter supplies'],['Our foster puppies are running low on formula','food'],
 ['Two carriers broke and we need safe replacements',null],['xyz mystery request',null]
])assert.equal(predict(s),k,s);
const a={name:'Milo',notes:'Vet examination and prescribed medicine',goal:180,currency:'MYR'};
assert.match(makeDraft(a).appeal,/MYR 180\.00/);
assert.match(makeDraft(a).appeal,/Vet examination and prescribed medicine/);
assert.equal(makeDraft({...a,notes:'xyz'}).appeal,null);
for(const v of [-5,0,NaN,Infinity,'']) assert.throws(()=>makeDraft({...a,goal:v}));
assert.throws(()=>makeDraft({...a,currency:'XXX'}));
assert.throws(()=>makeDraft({...a,name:' '}));
console.log('Model and safety checks passed.');
