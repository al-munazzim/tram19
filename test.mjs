import assert from 'node:assert/strict';
import {plan} from './route.mjs';
assert.equal(plan(0,0),null);
assert.equal(plan(0,8).items.find(x=>x.title==='Nationaltheater').view,'links');
assert.equal(plan(8,0).items.find(x=>x.title==='Nationaltheater').view,'rechts');
assert.match(plan(0,9).legs.at(-1),/U5/);
assert.match(plan(9,0).legs[0],/U5/);
