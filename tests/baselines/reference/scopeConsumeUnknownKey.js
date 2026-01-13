//// [tests/cases/compiler/scope/scopeConsumeUnknownKey.ts] ////

//// [scopeConsumeUnknownKey.ts]
// Test that consume method rejects unknown keys

interface UserData {
    id: number;
    name: string;
}

scope myScope {
    const userData: UserData = { id: 1, name: "John" };
    const version = "1.0.0";
    
    provide { userData, version };
}

async function testUnknownKey() {
    // This should cause a type error - unknown key
    const invalid = await myScope.consume('unknownKey');
}


//// [scopeConsumeUnknownKey.js]
"use strict";
// Test that consume method rejects unknown keys
scope;
myScope;
{
    const userData = { id: 1, name: "John" };
    const version = "1.0.0";
}
async function testUnknownKey() {
    // This should cause a type error - unknown key
    const invalid = await myScope.consume('unknownKey');
}
