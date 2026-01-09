// Test to demonstrate scope syntax making file a module

scope test {
    let value = 42;
}

// This should be in module context now
console.log("Module test");

export {};