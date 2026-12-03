import test from 'node:test';
import assert from 'node:assert/strict';
import {deploymentOrigin} from './deployment-origin.mjs';
test('origines publiques exactes et sous-domaines Bobine',()=>{
  for(const value of ['https://bobine.fit','https://www.bobine.fit/','https://packages.bobine.fit'])assert.equal(deploymentOrigin(value),value.replace(/\/$/,''));
});
test('destinations ambiguës ou étrangères refusées',()=>{
  for(const value of ['http://bobine.fit','https://bobine.fit.attacker.test','https://evilbobine.fit','https://bobine.fit@attacker.test','https://user@bobine.fit','https://bobine.fit:8443','https://bobine.fit/path','https://bobine.fit?token=x','https://bobine.fit#x','https://bobine.fit.','file:///etc/passwd','https://127.0.0.1'])assert.throws(()=>deploymentOrigin(value),value);
});
