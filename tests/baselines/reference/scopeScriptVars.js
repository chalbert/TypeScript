//// [tests/cases/compiler/scope/passing/scopeScriptVars.ts] ////

//// [scopeScriptVars.ts]
// Test global variable behavior without scope syntax (should be global)

var globalVar = "I am a variable";
declare var window: any;
console.log(window.globalVar); // Should exist on window in script mode

export {};

//// [scopeScriptVars.js]
"use strict";
// Test global variable behavior without scope syntax (should be global)
Object.defineProperty(exports, "__esModule", { value: true });
var globalVar = "I am a variable";
console.log(window.globalVar); // Should exist on window in script mode
