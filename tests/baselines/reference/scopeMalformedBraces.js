//// [tests/cases/compiler/scope/passing/scopeMalformedBraces.ts] ////

//// [scopeMalformedBraces.ts]
// Test case: scope with malformed curly braces
scope app {
    let x = 42;
// Missing closing brace

export {};

//// [scopeMalformedBraces.js]
var app = { name: "app", consume: function (key) { throw new Error("No values provided in this scope"); } };
