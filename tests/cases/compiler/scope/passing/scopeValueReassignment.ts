// Test scope value reassignment - should error since scopes are compile-time constructs

// Case 1: Basic scope value assignment
scope app {
    let x = 42;
}

const foo = app;

// Case 2: Using scope as a value in expression
scope data {
    let y = 24;
}

const result = data + 1;

// Case 3: Passing scope as function argument
scope config {
    let setting = "test";
}

function process(obj: any) {
    return obj;
}

const processed = process(config);

// Case 4: Destructuring attempt on scope
scope user {
    let name = "Alice";
    let age = 25;
}

const { name } = user;

function allo() {}
const { name } = allo;

export {};  