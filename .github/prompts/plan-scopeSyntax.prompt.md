# Plan: New Scope Syntax Implementation

Create a new `scope` declaration syntax that generates proper AST nodes for parsing `scope` blocks with `provide` statements.

## Target Syntax

```typescript
scope app {
  provide * from './src/AppRoot';
  provide 'plateau';
}
```

Key requirements:
- Scope name is optional
- Scope declaration creates an object with a single 'consume' method
- Scope can only accept provide statements
- Two provide statement forms: string literals and re-export syntax
- Focus only on AST generation (no type checking, emitting, etc.)

## Implementation Steps

1. **Define new SyntaxKind enums** in [types.ts](src/compiler/types.ts) for `ScopeKeyword`, `ProvideKeyword`, `ScopeDeclaration`, `ProvideDeclaration`
2. **Create AST node interfaces** in [types.ts](src/compiler/types.ts) for `ScopeDeclaration`, `ProvideDeclaration`, and `ScopeBlock` nodes
3. **Add keyword mapping** in [scanner.ts](src/compiler/scanner.ts) to recognize `scope` and `provide` as keywords
4. **Implement parser functions** in [parser.ts](src/compiler/parser.ts) for `parseScopeDeclaration()`, `parseProvideDeclaration()`, and `parseScopeBlock()`
5. **Update factory methods** in [nodeFactory.ts](src/compiler/factory/nodeFactory.ts) to create scope and provide AST nodes
6. **Create unit tests** in [tests/cases/compiler/](tests/cases/compiler/) to validate AST structure matches expected output

## TDD Approach

Work progressively, one test/feature at a time:

1. **Test 1: Basic named scope with string provide**
   ```typescript
   scope app {
     provide 'plateau';
   }
   ```
   Expected AST:
   ```
   ScopeDeclaration {
     name: Identifier("app"),
     body: ScopeBlock {
       statements: [
         ProvideDeclaration {
           exportClause: StringLiteral("plateau")
         }
       ]
     }
   }
   ```

2. **Test 2: Anonymous scope**
   ```typescript
   scope {
     provide 'feature';
   }
   ```

3. **Test 3: Re-export provide syntax**
   ```typescript
   scope app {
     provide * from './module';
   }
   ```

4. **Test 4: Multiple provide statements**
   ```typescript
   scope app {
     provide 'feature1';
     provide * from './module';
     provide 'feature2';
   }
   ```

## Validation Process

At each step:
1. Create test case defining expected AST structure
2. Wait for approval before implementation
3. Implement minimal changes to make test pass
4. Validate all existing unit tests still pass
5. Validate `npm run build` script succeeds
6. Move to next test case

## Further Considerations

1. **Scope nesting**: No nested scope declarations allowed (module-level only)
2. **Error handling**: Add parser error recovery for malformed provide statements
3. **Test coverage**: Focus on basic syntax parsing, edge cases with optional names, and both provide statement types
4. **AST node relationships**: Ensure proper parent-child relationships in AST
5. **Source location tracking**: Maintain accurate position information for all new nodes
