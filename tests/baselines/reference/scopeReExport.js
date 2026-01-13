//// [tests/cases/compiler/scope/passing/scopeReExport.ts] ////

//// [scopeReExport.ts]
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

//// [scopeReExport.js]
"use strict";
// Test Case 3: Re-export syntax with multiple provides
Object.defineProperty(exports, "__esModule", { value: true });
scope;
services;
{
}
