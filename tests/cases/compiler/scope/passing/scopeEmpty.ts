// @noEmit: true
// Test Case 4: Empty scope declarations

// Named empty scope
scope app {
}

// Expected AST structure for named empty scope:
// ScopeDeclaration {
//   name: Identifier("app"),
//   body: ScopeBlock {
//     statements: [] // Empty array
//   }
// }

export {};

