//// [tests/cases/compiler/scope/passing/scopeModuleBehavior.ts] ////

//// [scopeModuleBehavior.ts]
// Test to demonstrate scope syntax making file a module

scope test {
    let value = 42;
}

// This should be in module context now
console.log("Module test");

export {};

//// [scopeModuleBehavior.js]
"use strict";
// Test to demonstrate scope syntax making file a module
Object.defineProperty(exports, "__esModule", { value: true });
scope;
test;
{
    var value = 42;
}
// This should be in module context now
console.log("Module test");
