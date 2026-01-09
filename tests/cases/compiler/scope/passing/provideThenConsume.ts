// Test valid provide before consume at scope top

// First provide some values at module level
const externalValue = 100;
const value = 200;
provide { externalValue, value };

scope provideThenConsume {
    // This should be valid - provide first, then consume
    const exportedValue = 42;
    provide { exportedValue };
    consume { externalValue };
    
    // Use the consumed value
    const processed = externalValue * 2;
    
    provide { processed };
}

scope consumeOnly {
    // This should still be valid - consume at top when no provides
    consume { value };
    
    const result = value + 1;
    provide { result };
}

export {};