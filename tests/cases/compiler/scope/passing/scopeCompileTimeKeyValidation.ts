// @strict: true
// Test that unknown keys are rejected at compile time

scope testScope {
    const message = "Hello";
    const count = 42;
    
    provide { message, count };
}

// Valid usage should work (async)
async function testValidKeys() {
    const validMessage = await testScope.consume('message');
    const validCount = await testScope.consume('count');
}

// Invalid usage should cause compile errors
async function testInvalidKeys() {
    const invalidKey1 = await testScope.consume('unknown'); // error: Argument of type '"unknown"' is not assignable
    const invalidKey2 = await testScope.consume('missing'); // error: Argument of type '"missing"' is not assignable
}

export {};