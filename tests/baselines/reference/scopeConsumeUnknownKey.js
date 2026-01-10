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
const userData = { id: 1, name: "John" };
const version = "1.0.0";
const myScope = { name: "myScope", __provided_userData: userData, __provided_version: version, async consume(key) { switch (key) {
        case "userData": return this.__provided_userData;
        case "version": return this.__provided_version;
        default: throw new Error("Unknown key '" + key + "'. Available keys: 'userData', 'version'");
    } } };
async function testUnknownKey() {
    // This should cause a type error - unknown key
    const invalid = await myScope.consume('unknownKey');
}
