// Test malformed provide syntax - should error like export { value: 42 }

scope myScope {
    // This should error - provide uses object literal syntax instead of export specifier syntax
    provide { value: 42 };
}

export {};