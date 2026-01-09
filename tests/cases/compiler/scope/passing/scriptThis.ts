// Test top-level 'this' without scope syntax (should be global object)

console.log(this); // In script mode: points to global object
console.log(typeof this); // Should be "object" in script mode

export {};