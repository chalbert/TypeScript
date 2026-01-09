//// [tests/cases/compiler/scope/failing/consumeInvalidPosition.ts] ////

//// [consumeInvalidPosition.ts]
// Test consume statements in invalid positions

const value = 42;
provide { value };

// This should error - consume after other statements
consume { value };

export {};

//// [consumeInvalidPosition.js]
"use strict";
// Test consume statements in invalid positions
Object.defineProperty(exports, "__esModule", { value: true });
var value = 42;
