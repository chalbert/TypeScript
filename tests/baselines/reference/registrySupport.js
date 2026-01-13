//// [tests/cases/compiler/scope/passing/registrySupport.ts] ////

//// [registrySupport.ts]
scope testScope {
    // Default registry
    const version = "1.0.0";
    provide { version };
    
    // Named registry
    const appName = "MyApp";
    provide { appName } to 'appRegistry';
    
    // Consume from default registry
    consume { version };
    
    // Consume from named registry
    consume { appName } of 'appRegistry';
}

// Test consuming with registry (should work if registry exists in scope)
scope testScope2 {
    const config = { debug: true };
    provide { config } to 'debugRegistry';
}


//// [registrySupport.js]
"use strict";
// Default registry
const version = "1.0.0";
// Named registry
const appName = "MyApp";
const testScope = { name: "testScope", "__provided:default:version": version, "__provided:appRegistry:appName": appName, async consume(key, registry?) { const registryKey = registry ?? "default"; switch (registryKey) {
        case "default": switch (key) {
            case "version": return this["__provided:default:version"];
            default: throw new Error("Unknown key '" + key + "' in registry 'default'. Available keys: 'version'" + "");
        }
        case "appRegistry": switch (key) {
            case "appName": return this["__provided:appRegistry:appName"];
            default: throw new Error("Unknown key '" + key + "' in registry 'appRegistry'. Available keys: 'appName'" + "");
        }
        default: throw new Error("Unknown registry '" + registryKey + "'. Available registries: 'default', 'appRegistry'");
    } } };
const config = { debug: true };
const testScope2 = { name: "testScope2", "__provided:debugRegistry:config": config, async consume(key, registry?) { const registryKey = registry ?? "default"; switch (registryKey) {
        case "default": switch (key) {
            default: throw new Error("No values provided in registry 'default'");
        }
        case "debugRegistry": switch (key) {
            case "config": return this["__provided:debugRegistry:config"];
            default: throw new Error("Unknown key '" + key + "' in registry 'debugRegistry'. Available keys: 'config'" + "");
        }
        default: throw new Error("Unknown registry '" + registryKey + "'. Available registries: 'default', 'debugRegistry'");
    } } };
