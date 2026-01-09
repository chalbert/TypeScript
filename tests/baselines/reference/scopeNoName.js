//// [tests/cases/compiler/scope/passing/scopeNoName.ts] ////

//// [scopeNoName.ts]
// Test case: scope without name (anonymous scope)
scope {
    let x = 42;
    provide x;
}

export {};

//// [scopeNoName.js]
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var  = { name: "", consume: function (key) { throw new Error("No values provided in this scope"); } };
