//// [tests/cases/compiler/scope/scopeConsumeErrors.ts] ////

//// [scopeConsumeErrors.ts]
// Test that consume method rejects invalid keys

interface UserData {
    id: number;
    name: string;
}

scope myScope {
    const userData: UserData = { id: 1, name: "John" };
    const version = "1.0.0";
    
    provide { userData, version };
}

// These should error - invalid keys
const invalid1 = myScope.consume('notProvided');
const invalid2 = myScope.consume('config');
const invalid3 = myScope.consume('data');

// This should error - wrong type assignment
const wrongType: number = myScope.consume('version');


//// [scopeConsumeErrors.js]
"use strict";
// Test that consume method rejects invalid keys
scope;
myScope;
{
    var userData_1 = { id: 1, name: "John" };
    var version_1 = "1.0.0";
}
// These should error - invalid keys
var invalid1 = myScope.consume('notProvided');
var invalid2 = myScope.consume('config');
var invalid3 = myScope.consume('data');
// This should error - wrong type assignment
var wrongType = myScope.consume('version');
