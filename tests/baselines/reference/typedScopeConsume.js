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
// This module provides values through a scope, not exports
scope;
externalScope;
{
    const version = "1.0.0";
    const userData = { id: 1, name: "John", role: "admin" };
    const config = { environment: "production", debug: false };
}
export {};
//// [main.js]
scope;
typedSource;
{
    './externalModule';
    const userData = { id: 1, name: "John", role: "admin" };
    const config = { environment: "production", debug: false };
}
scope;
typedConsumer;
{
    // Test that the consumed variables have correct types
    const configEnv = config.environment; // should be string
    const configDebug = config.debug; // should be boolean
    const versionStr = version; // should be string
    // Verify types work with method calls
    const upperEnv = config.environment.toUpperCase(); // should work - string method
    const configKeys = Object.keys(config); // should work - object method
}
export {};
