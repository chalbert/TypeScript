// Test comprehensive provide and consume functionality

scope dataScope {
    const message = "Hello TypeScript";
    const count = 100;
    const isActive = true;
    const items = [1, 2, 3];
    
    provide { message, count, isActive, items };
}

// Test consuming different types (async)
async function testConsume() {
    const text = await dataScope.consume('message');
    const num = await dataScope.consume('count');  
    const flag = await dataScope.consume('isActive');
    const list = await dataScope.consume('items');
    
    console.log('All values consumed successfully');
    
    // Test that scope name still works
    console.log('Scope name:', dataScope.name);
}

testConsume();

// Test error for unknown key
scope emptyScope {
    // No provides
}

async function testError() {
    try {
        await emptyScope.consume('anything');
    } catch (e) {
        console.log('Expected error:', e.message);
    }
}

testError();

export {};