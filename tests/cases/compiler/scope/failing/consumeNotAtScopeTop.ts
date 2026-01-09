// Test consume statements not at top of scope declaration

scope myScope {
    const value = 42;
    provide { value };
    
    // This should error - consume not at top of scope
    consume { value };
}

export {};