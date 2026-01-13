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
scope;
invalidConsumeOrder;
{
    // This should error - consume after variable declaration
    var temp_1 = 42;
}
