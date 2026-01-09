// Test Case 3: Re-export syntax with multiple provides

scope services {
    provide * from './moduleA';
    provide * from './moduleB';
}

// Expected AST structure:
// ScopeDeclaration {
//   name: Identifier("services"),
//   body: ScopeBlock {
//     statements: [
//       ProvideDeclaration {
//         exportClause: NamespaceExport { name: "*" },
//         moduleSpecifier: StringLiteral("./moduleA")
//       },
//       ProvideDeclaration {
//         exportClause: NamespaceExport { name: "*" },
//         moduleSpecifier: StringLiteral("./moduleB")
//       }
//     ]
//   }
// }

export {};