//// [tests/cases/compiler/scope/passing/scriptThis.ts] ////

//// [scriptThis.ts]
// Test top-level 'this' without scope syntax (should be global object)

console.log(this); // In script mode: points to global object
console.log(typeof this); // Should be "object" in script mode

export {};

//// [scriptThis.js]
"use strict";
// Test top-level 'this' without scope syntax (should be global object)
Object.defineProperty(exports, "__esModule", { value: true });
console.log(this); // In script mode: points to global object
console.log(typeof this); // Should be "object" in script mode
