//// [tests/cases/compiler/scope/failing/consumeInFunction.ts] ////

//// [consumeInFunction.ts]
// Test consume statements inside functions

const config = { apiUrl: "https://api.com" };
provide { config };

function test() {
    // This should error - consume inside function
    consume { config };
    return config;
}

export {};

//// [consumeInFunction.js]
"use strict";
// Test consume statements inside functions
Object.defineProperty(exports, "__esModule", { value: true });
var config = { apiUrl: "https://api.com" };
function test() {
    return _a.config;
}
