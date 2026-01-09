//// [tests/cases/compiler/scope/passing/scopedModuleInvalidKey.ts] ////

//// [scopedModuleInvalidKey.ts]
// Test that consuming invalid keys produces errors

const config = { apiUrl: "https://api.com", timeout: 5000 };
provide { config };

export {};

//// [scopedModuleInvalidKey.js]
"use strict";
// Test that consuming invalid keys produces errors
Object.defineProperty(exports, "__esModule", { value: true });
var config = { apiUrl: "https://api.com", timeout: 5000 };
