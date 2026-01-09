//// [tests/cases/compiler/scope/passing/consumeOrderingValid.ts] ////

//// [consumeOrderingValid.ts]
// Test valid consume statement ordering at module level

import fs from 'fs';

// This should be valid - consume after imports
consume { config, settings };

const config = { apiUrl: "https://api.com", timeout: 5000 };
const settings = { theme: "dark", language: "en" };

provide { config, settings };

export {};

//// [consumeOrderingValid.js]
"use strict";
// Test valid consume statement ordering at module level
Object.defineProperty(exports, "__esModule", { value: true });
var config = { apiUrl: "https://api.com", timeout: 5000 };
var settings = { theme: "dark", language: "en" };
