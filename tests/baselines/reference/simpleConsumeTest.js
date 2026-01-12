//// [tests/cases/compiler/scope/passing/simpleConsumeTest.ts] ////

//// [simpleConsumeTest.ts]
interface UserData {
    id: number;
    name: string;
}

scope source {
    const userData: UserData = { id: 1, name: "John" };
    provide { userData };
}

scope consumer {
    consume { userData } from source;
    
    // When we reference userData here, which symbol do we get?
    // It should be the ConsumeSpecifier symbol, which aliases to the ProvideSpecifier symbol
    const x = userData;
}


//// [simpleConsumeTest.js]
"use strict";
const userData = { id: 1, name: "John" };
const source = { name: "source", "__provided:default:userData": userData, async consume(key, registry?) { const registryKey = registry ?? "default"; switch (registryKey) {
        case "default": switch (key) {
            case "userData": return this["__provided:default:userData"];
            default: throw new Error("Unknown key '" + key + "' in registry 'default'. Available keys: 'userData'" + "");
        }
        default: throw new Error("Unknown registry '" + registryKey + "'. Available registries: 'default'");
    } } };
// When we reference userData here, which symbol do we get?
// It should be the ConsumeSpecifier symbol, which aliases to the ProvideSpecifier symbol
const x = userData;
const consumer = { name: "consumer", async consume(key, registry?) { const registryKey = registry ?? "default"; switch (registryKey) {
        case "default": switch (key) {
            default: throw new Error("No values provided in registry 'default'");
        }
        default: throw new Error("Unknown registry '" + registryKey + "'. Available registries: 'default'");
    } } };
