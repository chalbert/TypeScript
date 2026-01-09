// @noEmit: true
// Test Case: Scope declarations with usage to test types

// Named scope with usage
scope app {
}

// Use the scope variable (async)
async function testScope() {
    await app.consume("test");
}
const scopeType = app;

export {};