//// [tests/cases/compiler/scope/passing/typedScopeConsume.ts] ////

//// [externalModule.ts]
// This module provides values through a scope, not exports
scope externalScope {
    const version = "1.0.0";
    
    interface UserData {
        id: number;
        name: string;
        role: string;
    }
    
    interface Config {
        environment: string;
        debug: boolean;
    }
    
    const userData: UserData = { id: 1, name: "John", role: "admin" };
    const config: Config = { environment: "production", debug: false };
    
    // Provide these values so they can be consumed by other modules
    provide { version };
    provide { userData };
    provide { config };
}

// Export something to make this a module
export {};

//// [main.ts]
interface UserData {
    id: number;
    name: string;
    role: string;
}

interface Config {
    environment: string;
    debug: boolean;
}

scope typedSource {
    // Consume from external module first (must be at top with provides)
    consume { version } from module './externalModule';
    
    const userData: UserData = { id: 1, name: "John", role: "admin" };
    const config: Config = { environment: "production", debug: false };
    
    provide { userData as userData2 };
    provide { config };
    provide { version };
}

scope typedConsumer {
    // Consume from typedSource (which re-provides external module's version)
    consume { config, version } from typedSource;
    
    // Test that the consumed variables have correct types
    const configEnv = config.environment;       // should be string
    const configDebug = config.debug;           // should be boolean
    const versionStr = version;                 // should be string
    
    // Verify types work with method calls
    const upperEnv = config.environment.toUpperCase();  // should work - string method
    const configKeys = Object.keys(config);             // should work - object method
    
    provide { configEnv, configDebug, versionStr, upperEnv, configKeys };
}

export {};


//// [externalModule.js]
const version = "1.0.0";
const userData = { id: 1, name: "John", role: "admin" };
const config = { environment: "production", debug: false };
const externalScope = { name: "externalScope", "__provided:default:version": version, "__provided:default:userData": userData, "__provided:default:config": config, async consume(key, registry?) { const registryKey = registry ?? "default"; switch (registryKey) {
        case "default": switch (key) {
            case "version": return this["__provided:default:version"];
            case "userData": return this["__provided:default:userData"];
            case "config": return this["__provided:default:config"];
            default: throw new Error("Unknown key '" + key + "' in registry 'default'. Available keys: 'version', 'userData', 'config'" + "");
        }
        default: throw new Error("Unknown registry '" + registryKey + "'. Available registries: 'default'");
    } } };
export {};
//// [main.js]
const userData = { id: 1, name: "John", role: "admin" };
const config = { environment: "production", debug: false };
const typedSource = { name: "typedSource", "__provided:default:userData2": userData, "__provided:default:config": config, "__provided:default:version": version, async consume(key, registry?) { const registryKey = registry ?? "default"; switch (registryKey) {
        case "default": switch (key) {
            case "userData2": return this["__provided:default:userData2"];
            case "config": return this["__provided:default:config"];
            case "version": return this["__provided:default:version"];
            default: throw new Error("Unknown key '" + key + "' in registry 'default'. Available keys: 'userData2', 'config', 'version'" + "");
        }
        default: throw new Error("Unknown registry '" + registryKey + "'. Available registries: 'default'");
    } } };
// Test that the consumed variables have correct types
const configEnv = config.environment; // should be string
const configDebug = config.debug; // should be boolean
const versionStr = version; // should be string
// Verify types work with method calls
const upperEnv = config.environment.toUpperCase(); // should work - string method
const configKeys = Object.keys(config); // should work - object method
const typedConsumer = { name: "typedConsumer", "__provided:default:configEnv": configEnv, "__provided:default:configDebug": configDebug, "__provided:default:versionStr": versionStr, "__provided:default:upperEnv": upperEnv, "__provided:default:configKeys": configKeys, async consume(key, registry?) { const registryKey = registry ?? "default"; switch (registryKey) {
        case "default": switch (key) {
            case "configEnv": return this["__provided:default:configEnv"];
            case "configDebug": return this["__provided:default:configDebug"];
            case "versionStr": return this["__provided:default:versionStr"];
            case "upperEnv": return this["__provided:default:upperEnv"];
            case "configKeys": return this["__provided:default:configKeys"];
            default: throw new Error("Unknown key '" + key + "' in registry 'default'. Available keys: 'configEnv', 'configDebug', 'versionStr', 'upperEnv', 'configKeys'" + "");
        }
        default: throw new Error("Unknown registry '" + registryKey + "'. Available registries: 'default'");
    } } };
export {};
