//// [tests/cases/compiler/scope/passing/registrySupport.ts] ////

//// [registrySupport.ts]
scope testScope {
    // Default registry
    const version = "1.0.0";
    provide { version };
    
    // Named registry
    const appName = "MyApp";
    provide { appName } in 'appRegistry';
    
    // Consume from default registry
    consume { version };
    
    // Consume from named registry
    consume { appName } in 'appRegistry';
}

// Test consuming with registry (should work if registry exists in scope)
scope testScope2 {
    const config = { debug: true };
    provide { config } in 'debugRegistry';
}


//// [registrySupport.js]
"use strict";
// Default registry
const version = "1.0.0";
// Named registry
const appName = "MyApp";
const testScope = { name: "testScope", __provided_version: version, __provided_appName: appName, async consume(key) { switch (key) {
        case "version": return this.__provided_version;
        case "appName": return this.__provided_appName;
        default: throw new Error("Unknown key '" + key + "'. Available keys: 'version', 'appName'");
    } } };
const config = { debug: true };
const testScope2 = { name: "testScope2", __provided_config: config, async consume(key) { switch (key) {
        case "config": return this.__provided_config;
        default: throw new Error("Unknown key '" + key + "'. Available keys: 'config'");
    } } };
