// Test valid consume at top of scope

scope myScope {
    // This should be valid - consume at top of scope
    consume { value };
    
    // Define the value we want to provide
    const value = 42;
    
    // Provide using export specifier syntax (not object literal)
    provide { value };
}

export {};