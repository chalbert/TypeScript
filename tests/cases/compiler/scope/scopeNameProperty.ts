// @strict: true
// Test that scope declarations create objects with a name property

scope myScope {
    const value = 42;
    provide { value };
}

// Verify scope has a name property
console.log(myScope.name); // Should output "myScope"
console.log(typeof myScope.name); // Should output "string"
console.log(myScope.name === "myScope"); // Should output true

// Test with different scope names
scope anotherScope {
    const data = "hello";
    provide { data };
}

console.log(anotherScope.name === "anotherScope"); // Should output true
