// The README imports the functions by name; Node must find them in the CommonJS file.
import assert from 'node:assert';
import { createRequire } from 'node:module';
import { atomicReplace, getOptimalThreads, isTermux, requireAmevaRuntime, version } from '../index.js';

for (const f of [atomicReplace, getOptimalThreads, isTermux, requireAmevaRuntime]) assert.equal(typeof f, 'function');
assert.equal(version, createRequire(import.meta.url)('../package.json').version);
console.log('ES module import PASS');
