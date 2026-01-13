//// [tests/cases/compiler/scope/passing/mixedStatements.ts] ////

//// [mixedStatements.ts]
// Test that both provide and regular statements work together in scope blocks

scope mixed {
    const apiEndpoint = "api-endpoint";
    provide { apiEndpoint };
    let config = "localhost:3000";
    provide { config };
    const port = 8080;
}

// This should work fine - no parsing errors
const test = mixed;

export {};

//// [mixedStatements.js]
"use strict";
// Test that both provide and regular statements work together in scope blocks
Object.defineProperty(exports, "__esModule", { value: true });
scope;
mixed;
{
    var apiEndpoint_1 = "api-endpoint";
    var config_1 = "localhost:3000";
    var port = 8080;
}
// This should work fine - no parsing errors
var test = mixed;
