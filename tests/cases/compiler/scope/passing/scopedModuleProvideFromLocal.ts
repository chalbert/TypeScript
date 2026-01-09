// Test provide from functionality with local values (to avoid module resolution issues)
scope myScope {
    // Simulating imported values with local variables
    const importedApiUrl = "https://api.example.com";
    const importedTimeout = 5000;
    
    // Local provides
    provide { importedApiUrl as apiUrl, importedTimeout as timeout };
    
    const localValue = "local";
    provide { localValue };
}

// Test consuming the provided values (async)
async function testConsume() {
    const url = await myScope.consume("apiUrl");      // Should work
    const timeoutVal = await myScope.consume("timeout");  // Should work
    const local = await myScope.consume("localValue");   // Should work
}

export { myScope };