import assert from 'node:assert/strict';
import {criticalPrimaryLoadoutUse,normalizeLaunchFillPlan} from '../src/craft-connections.js?v=5';

assert.deepEqual(Object.fromEntries(['hydrogen','methane','oxygen','water'].map(id=>[id,criticalPrimaryLoadoutUse(id)])),{hydrogen:'propellant',methane:'fuel',oxygen:'oxidizer',water:'coolant'});
assert.equal(criticalPrimaryLoadoutUse('methanol'),null,'Non-critical molecules do not request an automatic loadout assignment');

const emptyPreview={status:'IMPOSSIBLE',invalid:[],partial:{entries:[{use:'propellant',molecule:'hydrogen',target:0}],cost:{}},required:{H:2},missing:{H:{have:0,need:2}}};
const normalized=normalizeLaunchFillPlan(emptyPreview);assert.equal(normalized.status,'PARTIAL');assert.equal(normalized.emptyDeparture,true);
const invalidPreview={...emptyPreview,invalid:[{use:'propellant',molecule:'missing'}]};assert.equal(normalizeLaunchFillPlan(invalidPreview).status,'IMPOSSIBLE');

console.log('Craft connections passed: critical primary-role assignment and empty-departure launch plan normalization.');
