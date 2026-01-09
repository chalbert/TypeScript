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
var mixed = { name: "mixed", __provided_apiEndpoint: apiEndpoint, __provided_config: config, consume: function (key) { switch (key) {
        case "apiEndpoint": return this.__provided_apiEndpoint;
        case "config": return this.__provided_config;
        default: throw new Error("Unknown key '" + key + "'. Available keys: 'apiEndpoint', 'config'");
    } } };
// This should work fine - no parsing errors
var test = mixed;
