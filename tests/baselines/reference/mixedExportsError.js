//// [tests/cases/compiler/scope/passing/mixedExportsError.ts] ////

//// [mixedExportsError.ts]
// Test that mixing exports and provides should error
export const regularValue = "exported";

const scopedValue = "scoped";
provide { scopedValue }; // Should error - cannot mix exports and provides

export {};

//// [mixedExportsError.js]
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.regularValue = void 0;
// Test that mixing exports and provides should error
exports.regularValue = "exported";
var scopedValue = "scoped";
