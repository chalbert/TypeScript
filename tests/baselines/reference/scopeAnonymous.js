//// [tests/cases/compiler/scope/passing/scopeAnonymous.ts] ////

//// [scopeAnonymous.ts]
// This test is no longer needed as anonymous scopes are not supported
// Scope declarations must have a name

// Basic named scope with named export provide
scope namedScope {
  const service = "service-value";
  provide { service };
}

export {};


//// [scopeAnonymous.js]
"use strict";
// This test is no longer needed as anonymous scopes are not supported
// Scope declarations must have a name
Object.defineProperty(exports, "__esModule", { value: true });
var namedScope = { name: "namedScope", __provided_service: service, consume: function (key) { switch (key) {
        case "service": return this.__provided_service;
        default: throw new Error("Unknown key '" + key + "'. Available keys: 'service'");
    } } };
