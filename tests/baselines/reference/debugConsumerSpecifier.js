//// [tests/cases/compiler/scope/passing/debugConsumerSpecifier.ts] ////

//// [debugConsumerSpecifier.ts]
// Simple test case to debug ConsumerSpecifier binding

interface UserData {
    id: number;
    name: string;
}

scope typedSource {
    const userData: UserData = { id: 1, name: "John" };
    provide { userData };
}

scope typedConsumer {
    // Debug: What happens when we consume from typedSource?
    consume { userData } from typedSource;
    
    // Use the consumed data to trigger alias resolution
    const userId = userData.id;
    const userName = userData.name;
}


//// [debugConsumerSpecifier.js]
"use strict";
// Simple test case to debug ConsumerSpecifier binding
const userData = { id: 1, name: "John" };
const typedSource = { name: "typedSource", "__provided:default:userData": userData, async consume(key, registry?) { const registryKey = registry ?? "default"; switch (registryKey) {
        case "default": switch (key) {
            case "userData": return this["__provided:default:userData"];
            default: throw new Error("Unknown key '" + key + "' in registry 'default'. Available keys: 'userData'" + "");
        }
        default: throw new Error("Unknown registry '" + registryKey + "'. Available registries: 'default'");
    } } };
// Use the consumed data to trigger alias resolution
const userId = userData.id;
const userName = userData.name;
const typedConsumer = { name: "typedConsumer", async consume(key, registry?) { const registryKey = registry ?? "default"; switch (registryKey) {
        case "default": switch (key) {
            default: throw new Error("No values provided in registry 'default'");
        }
        default: throw new Error("Unknown registry '" + registryKey + "'. Available registries: 'default'");
    } } };
