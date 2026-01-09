// @noEmit: true
// Test Case 1: Basic named scope with named export provide

scope app {
  const plateau = "plateau-value";
  provide { plateau };
}

// Expected AST structure:
// ScopeDeclaration {
//   name: Identifier("app"),
//   body: ScopeBlock {
//     statements: [
//       ProvideDeclaration {
//         exportClause: NamedExports([{name: "plateau"}])
//       }
//     ]
//   }
// }

export {};
