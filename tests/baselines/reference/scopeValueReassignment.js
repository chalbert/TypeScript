//// [tests/cases/compiler/scope/passing/scopeValueReassignment.ts] ////

//// [scopeValueReassignment.ts]
// Test scope value reassignment - should error since scopes are compile-time constructs

// Case 1: Basic scope value assignment
scope app {
    let x = 42;
}

const foo = app;

// Case 2: Using scope as a value in expression
scope data {
    let y = 24;
}

const result = data + 1;

// Case 3: Passing scope as function argument
scope config {
    let setting = "test";
}

function process(obj: any) {
    return obj;
}

const processed = process(config);

// Case 4: Destructuring attempt on scope
scope user {
    let name = "Alice";
    let age = 25;
}

const { name } = user;

function allo() {}
const { name } = allo;

export {};  

//// [scopeValueReassignment.js]
"use strict";
// Test scope value reassignment - should error since scopes are compile-time constructs
Object.defineProperty(exports, "__esModule", { value: true });
// Case 1: Basic scope value assignment
scope;
app;
{
    var x = 42;
}
var foo = app;
// Case 2: Using scope as a value in expression
scope;
data;
{
    var y = 24;
}
var result = data + 1;
// Case 3: Passing scope as function argument
scope;
config;
{
    var setting = "test";
}
function process(obj) {
    return obj;
}
var processed = process(config);
// Case 4: Destructuring attempt on scope
scope;
user;
{
    var name_1 = "Alice";
    var age = 25;
}
var name = user.name;
function allo() { }
var name = allo.name;
