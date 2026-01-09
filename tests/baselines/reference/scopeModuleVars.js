//// [tests/cases/compiler/scope/passing/scopeModuleVars.ts] ////

//// [scopeModuleVars.ts]
// Test global variable behavior with scope syntax (should be module-local)

scope test {
    let value = 42;
}

var globalVar = "I am a variable";
declare var window: any;
console.log(window.globalVar); // Should be undefined in module mode

export {};

//// [scopeModuleVars.js]
"use strict";
// Test global variable behavior with scope syntax (should be module-local)
Object.defineProperty(exports, "__esModule", { value: true });
var test = { name: "test", consume: function (key) { throw new Error("No values provided in this scope"); } };
var globalVar = "I am a variable";
console.log(window.globalVar); // Should be undefined in module mode
