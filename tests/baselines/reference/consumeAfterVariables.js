//// [tests/cases/compiler/scope/passing/consumeAfterVariables.ts] ////

//// [consumeAfterVariables.ts]
// Test invalid consume positioning - after non-provide/consume statements

scope invalidConsumeOrder {
    // This should error - consume after variable declaration
    const temp = 42;
    consume { value };  // Error: TS1551
    
    provide { temp };
}

export {};

//// [consumeAfterVariables.js]
"use strict";
// Test invalid consume positioning - after non-provide/consume statements
Object.defineProperty(exports, "__esModule", { value: true });
var invalidConsumeOrder = { name: "invalidConsumeOrder", __provided_temp: temp, consume: function (key) { switch (key) {
        case "temp": return this.__provided_temp;
        default: throw new Error("Unknown key '" + key + "'. Available keys: 'temp'");
    } } };
