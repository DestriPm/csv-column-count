const fs = require('fs');
const { processFile } = require('./solution.js');

if (require.main === module) {
    const args = process.argv.slice(2);
    if (args.length >= 2) {
        processFile(args[0], args[1]);
    } else {
        processFile('/input/ex1-brief.in', '/output/ex1-brief.out');
    }
}

module.exports = { processFile };
