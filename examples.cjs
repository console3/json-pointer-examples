'use strict';

const assert = require('node:assert/strict');
const sample = require('./sample.json');

// Plain JSON Pointer strings (RFC 6901 section 5). URI fragments are a separate encoding.
function readPointer(value, path) {
    if (path === '') return value;
    if (!path.startsWith('/')) throw new SyntaxError('Expected an initial slash');
    for (const part of path.slice(1).split('/')) {
        if (/~(?![01])/.test(part)) throw new SyntaxError('Invalid tilde escape');
        const key = part.replace(/~1/g, '/').replace(/~0/g, '~');
        if (Array.isArray(value) && !/^(0|[1-9][0-9]*)$/.test(key)) {
            throw new RangeError('Expected a zero-based array index');
        }
        if (value === null || typeof value !== 'object' || !Object.hasOwn(value, key)) {
            throw new RangeError('No matching field');
        }
        value = value[key];
    }
    return value;
}

const checks = [
    ['', sample],
    ['/', 'empty key'],
    ['/orders/1/id', '9007199254740995'],
    ['/orders/0/amount', '19.90'],
    ['/a~1b/~0tag', true],
    ['/a.b', 'literal dot'],
    ['/a/b', 'nested b'],
    ['/~01', 'tilde and digit'],
    ['/01', 'object key'],
    ['/颜色/1', '绿']
];
const failures = [
    ['orders', SyntaxError], ['/a~2b', SyntaxError], ['/~', SyntaxError],
    ['/orders/01', RangeError], ['/orders/2', RangeError], ['/orders/-', RangeError],
    ['/orders/length', RangeError], ['/toString', RangeError], ['/orders/0/id/0', RangeError]
];
for (const [path, expected] of checks) assert.deepEqual(readPointer(sample, path), expected);
for (const [path, error] of failures) assert.throws(() => readPointer(sample, path), error);
console.log(checks.length + ' values and ' + failures.length + ' expected errors verified.');
if (process.argv.length > 2) console.log(JSON.stringify(readPointer(sample, process.argv[2])));
