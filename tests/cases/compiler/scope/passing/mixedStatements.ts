// Test that both provide and regular statements work together in scope blocks

scope mixed {
    const apiEndpoint = "api-endpoint";
    provide { apiEndpoint };
    let config = "localhost:3000";
    provide { config };
    const port = 8080;
}

// This should work fine - no parsing errors
const test = mixed;

export {};