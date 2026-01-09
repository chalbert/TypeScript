//// [tests/cases/compiler/scope/failing/consumeNotAtScopeTop.ts] ////

//// [consumeNotAtScopeTop.ts]
// Test consume statements not at top of scope declaration

scope myScope {
    const value = 42;
    provide { value };
    
    // This should error - consume not at top of scope
    consume { value };
}

export {};

//// [consumeNotAtScopeTop.js]
"use strict";
// Test consume statements not at top of scope declaration
Object.defineProperty(exports, "__esModule", { value: true });
var myScope = { name: "myScope", __provided_value: value, consume: function (key) { switch (key) {
        case "value": return this.__provided_value;
        default: throw new Error("Unknown key '" + key + "'. Available keys: 'value'");
    } } };
