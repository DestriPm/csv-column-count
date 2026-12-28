const assert = require('assert');
const { processFile } = require('./solution.js');
const fs = require('fs');
const path = require('path');

const kitDir = '/home/hatch/makefun-agent/kits/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78-kit';
const examples = ['ex1-brief', 'ex2-brief', 'ex3-corners'];

for (const ex of examples) {
    const inputPath = path.join(kitDir, 'examples', 'input', ex + '.in');
    const outputPath = path.join('/tmp', ex + '.out');
    const refPath = path.join(kitDir, 'examples', 'reference', ex + '.out');

    processFile(inputPath, outputPath);

    const actual = fs.readFileSync(outputPath, 'utf8');
    const expected = fs.readFileSync(refPath, 'utf8');

    assert.strictEqual(actual, expected, `Mismatch for ${ex}`);
    console.log(`Passed ${ex}`);
}

console.log('All example tests passed successfully!');
