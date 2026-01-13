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
// Test case: scope without name (anonymous scope)
scope;
{
    var x = 42;
    x;
}
