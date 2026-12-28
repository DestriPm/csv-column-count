const fs = require('fs');

function countFields(line) {
    let fields = 1;
    let inQuotes = false;
    let i = 0;
    const len = line.length;
    while (i < len) {
        const c = line.charCodeAt(i);
        if (c === 34) { // '"'
            if (inQuotes && i + 1 < len && line.charCodeAt(i + 1) === 34) {
                i += 2;
                continue;
            }
            inQuotes = !inQuotes;
            i++;
        } else if (c === 44 && !inQuotes) { // ','
            fields++;
            i++;
        } else {
            i++;
        }
    }
    return fields;
}

function processFile(inputPath, outputPath) {
    const content = fs.readFileSync(inputPath, 'utf8');
    const lines = content.split('\n');
    if (lines.length > 0 && lines[lines.length - 1] === '') {
        lines.pop();
    }
    const fd = fs.openSync(outputPath, 'w');
    const CHUNK_SIZE = 8192;
    let outBuf = [];
    for (let i = 0; i < lines.length; i++) {
        outBuf.push(countFields(lines[i]) + '\n');
        if (outBuf.length >= CHUNK_SIZE) {
            fs.writeSync(fd, outBuf.join(''));
            outBuf = [];
        }
    }
    if (outBuf.length > 0) {
        fs.writeSync(fd, outBuf.join(''));
    }
    fs.closeSync(fd);
}

if (require.main === module) {
    const args = process.argv.slice(2);
    if (args.length >= 2) {
        processFile(args[0], args[1]);
    } else {
        const id = args[0] || 'ex1-brief';
        processFile('/input/' + id + '.in', '/output/' + id + '.out');
    }
}

module.exports = { countFields, processFile };
