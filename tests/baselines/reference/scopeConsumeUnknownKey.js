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
const myScope = { name: "myScope", "__provided:default:userData": userData, "__provided:default:version": version, async consume(key, registry?) { const registryKey = registry ?? "default"; switch (registryKey) {
        case "default": switch (key) {
            case "userData": return this["__provided:default:userData"];
            case "version": return this["__provided:default:version"];
            default: throw new Error("Unknown key '" + key + "' in registry 'default'. Available keys: 'userData', 'version'" + "");
        }
        default: throw new Error("Unknown registry '" + registryKey + "'. Available registries: 'default'");
    } } };
async function testUnknownKey() {
    // This should cause a type error - unknown key
    const invalid = await myScope.consume('unknownKey');
}
