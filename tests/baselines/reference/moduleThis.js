//// [tests/cases/compiler/scope/passing/moduleThis.ts] ////

//// [moduleThis.ts]
// Test top-level 'this' with scope syntax (should be undefined in module mode)

scope test {
    let value = 42;
}

console.log(this); // In module mode: should be undefined
console.log(typeof this); // Should be "undefined" in module mode

export {};

//// [moduleThis.js]
"use strict";
// Test top-level 'this' with scope syntax (should be undefined in module mode)
Object.defineProperty(exports, "__esModule", { value: true });
var test = { name: "test", consume: function (key) { throw new Error("No values provided in this scope"); } };
console.log(this); // In module mode: should be undefined
console.log(typeof this); // Should be "undefined" in module mode
