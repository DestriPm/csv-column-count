const assert = require('assert');
const { countFields, processFile } = require('./solution.js');
const fs = require('fs');

assert.strictEqual(countFields('a,b,c'), 3);
assert.strictEqual(countFields('"x,y",2,"he said ""hi"""'), 3);
assert.strictEqual(countFields('"a,b" ,c'), 2);

console.log('Basic assertions passed');
