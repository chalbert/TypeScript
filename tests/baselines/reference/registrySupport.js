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
scope;
testScope;
{
    // Default registry
    const version = "1.0.0";
    // Named registry
    const appName = "MyApp";
}
// Test consuming with registry (should work if registry exists in scope)
scope;
testScope2;
{
    const config = { debug: true };
}
