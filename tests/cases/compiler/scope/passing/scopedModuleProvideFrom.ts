// Test provide from functionality in scope declarations with proper module imports

// @filename: providerModule.ts
export const apiUrl = "https://api.example.com";
export const timeout = 5000;
export const debugMode = false;
export const maxRetries = 3;

// @filename: serverModule.ts
export const logLevel = "info";
export const enableMetrics = true;
export const serverPort = 8080;

// @filename: consumer.ts
// First scope: Test specific named imports from different modules
scope appConfig {
    // Import specific values from provider module
    provide { apiUrl, timeout, debugMode } from "./providerModule";
    
    // Local provide for comparison  
    const localValue = "app-local";
    provide { localValue };
}

// Second scope: Test namespace import from different module
scope serverConfig {
    // Import entire module as namespace
    provide * as serverModule from "./serverModule";
    
    // Import specific values from different module (different from first scope)
    provide { maxRetries } from "./providerModule";
    
    // Local provide
    const environment = "development";
    provide { environment };
}

// Test consuming the provided values from first scope (async)
async function testFirstScope() {
    const url = await appConfig.consume("apiUrl");         // Should be string
    const timeoutVal = await appConfig.consume("timeout"); // Should be number  
    const debug = await appConfig.consume("debugMode");    // Should be boolean
    const appLocal = await appConfig.consume("localValue"); // Should be string
}

// Test consuming the provided values from second scope (async)
async function testSecondScope() {
    const server = await serverConfig.consume("serverModule"); // Should be the module namespace
    const retries = await serverConfig.consume("maxRetries");  // Should be number
    const env = await serverConfig.consume("environment");     // Should be string
}

export { appConfig, serverConfig };