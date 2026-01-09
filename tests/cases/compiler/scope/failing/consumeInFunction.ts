// Test consume statements inside functions

const config = { apiUrl: "https://api.com" };
provide { config };

function test() {
    // This should error - consume inside function
    consume { config };
    return config;
}

export {};