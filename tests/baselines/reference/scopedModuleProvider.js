//// [tests/cases/compiler/scope/passing/scopedModuleProvider.ts] ////

//// [scopedModuleProvider.ts]
// Test scoped module that provides values

const config = { apiUrl: "https://api.com", timeout: 5000 };
const settings = { theme: "dark", language: "en" };

provide { config, settings };

export {};

//// [scopedModuleProvider.js]
"use strict";
// Test scoped module that provides values
Object.defineProperty(exports, "__esModule", { value: true });
var config = { apiUrl: "https://api.com", timeout: 5000 };
var settings = { theme: "dark", language: "en" };
