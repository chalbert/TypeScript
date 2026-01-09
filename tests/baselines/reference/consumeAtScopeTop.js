//// [tests/cases/compiler/scope/passing/consumeAtScopeTop.ts] ////

//// [consumeAtScopeTop.ts]
// Test valid consume at top of scope

scope myScope {
    // This should be valid - consume at top of scope
    consume { value };
    
    // Define the value we want to provide
    const value = 42;
    
    // Provide using export specifier syntax (not object literal)
    provide { value };
}

export {};

//// [consumeAtScopeTop.js]
"use strict";
// Test valid consume at top of scope
Object.defineProperty(exports, "__esModule", { value: true });
var myScope = { name: "myScope", __provided_value: value, consume: function (key) { switch (key) {
        case "value": return this.__provided_value;
        default: throw new Error("Unknown key '" + key + "'. Available keys: 'value'");
    } } };
