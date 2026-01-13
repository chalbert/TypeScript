//// [tests/cases/compiler/scope/passing/provideThenConsume.ts] ////

//// [provideThenConsume.ts]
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

//// [provideThenConsume.js]
"use strict";
// Test valid provide before consume at scope top
Object.defineProperty(exports, "__esModule", { value: true });
// First provide some values at module level
var externalValue = 100;
var value = 200;
scope;
provideThenConsume;
{
    // This should be valid - provide first, then consume
    var exportedValue_1 = 42;
    // Use the consumed value
    var processed_1 = externalValue * 2;
}
scope;
consumeOnly;
{
    var result_1 = value + 1;
}
