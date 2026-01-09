//// [tests/cases/compiler/scope/failing/provideMalformedSyntax.ts] ////

//// [provideMalformedSyntax.ts]
// Test malformed provide syntax - should error like export { value: 42 }

scope myScope {
    // This should error - provide uses object literal syntax instead of export specifier syntax
    provide { value: 42 };
}

export {};

//// [provideMalformedSyntax.js]
"use strict";
// Test malformed provide syntax - should error like export { value: 42 }
Object.defineProperty(exports, "__esModule", { value: true });
var myScope = { name: "myScope", __provided_value: value, consume: function (key) { switch (key) {
        case "value": return this.__provided_value;
        default: throw new Error("Unknown key '" + key + "'. Available keys: 'value'");
    } } };
;
