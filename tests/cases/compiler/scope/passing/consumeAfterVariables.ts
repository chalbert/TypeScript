// Test invalid consume positioning - after non-provide/consume statements

scope invalidConsumeOrder {
    // This should error - consume after variable declaration
    const temp = 42;
    consume { value };  // Error: TS1551
    
    provide { temp };
}

export {};