// Test top-level 'this' with scope syntax (should be undefined in module mode)

scope test {
    let value = 42;
}

console.log(this); // In module mode: should be undefined
console.log(typeof this); // Should be "undefined" in module mode

export {};