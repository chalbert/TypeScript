//// [tests/cases/compiler/scope/passing/scopeMalformedBraces.ts] ////

//// [scopeMalformedBraces.ts]
// Test case: scope with malformed curly braces
scope app {
    let x = 42;
// Missing closing brace

export {};

//// [scopeMalformedBraces.js]
// Test case: scope with malformed curly braces
scope;
app;
{
    var x = 42;
    // Missing closing brace
    export {};
}
