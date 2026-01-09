// Test invalid scope syntax cases

// Case 1: Missing name (anonymous scope) - should error
scope {
    let x = 42;
}

// Case 2: Malformed curly brackets - missing opening brace
scope app
    let y = 24;
}

// Case 3: Malformed curly brackets - missing closing brace
scope data {
    let z = 13;

// Case 4: Empty scope name
scope {
}

export {};

// Case 5: Invalid characters in scope name
scope 123invalid {
    let w = 1;
}