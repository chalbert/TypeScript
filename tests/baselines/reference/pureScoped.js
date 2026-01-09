//// [tests/cases/compiler/scope/passing/pureScoped.ts] ////

//// [pureScoped.ts]
// Test pure scoped module functionality
const config = { apiUrl: "https://api.com", timeout: 5000 };
const settings = { theme: "dark", language: "en" };

provide { config, settings };

export {};

//// [pureScoped.js]
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Test pure scoped module functionality
var config = { apiUrl: "https://api.com", timeout: 5000 };
var settings = { theme: "dark", language: "en" };
