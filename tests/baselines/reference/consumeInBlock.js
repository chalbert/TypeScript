//// [tests/cases/compiler/scope/failing/consumeInBlock.ts] ////

//// [consumeInBlock.ts]
// Test consume statements inside blocks

const value = 10;
provide { value };

{
    // This should error - consume inside block
    consume { value };
}

export {};

//// [consumeInBlock.js]
"use strict";
// Test consume statements inside blocks
Object.defineProperty(exports, "__esModule", { value: true });
var value = 10;
{
}
