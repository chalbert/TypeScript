# Progressive Implementation Plan: Registry Support for Provide/Consume

## Overview
Add registry support to provide and consume declarations, allowing values to be organized into named registries within scopes.

## Syntax Goals
```typescript
// Default registry (unnamed)
provide { version };
consume { version };

// Named registry
provide { version } in 'otherRegistry';
consume { version } from scope in 'otherRegistry';

// Registry-to-registry transfer (future)
provide { version } from 'aRegistry' in 'someRegistry';

// Module imports (future, scope-only)
consume { version } from module './otherFile';
consume { version } from module './otherFile' in 'otherRegistry';
provide { version } from module './otherFile';
provide { version } from module './otherFile' in 'someRegistry';
```

## Phase 1: Registry Name Support (Current)

### Step 1: AST Updates
**File:** `src/compiler/types.ts`

Add `registryName` property to both declarations:

```typescript
export interface ProvideDeclaration extends DeclarationStatement {
    readonly kind: SyntaxKind.ProvideDeclaration;
    readonly parent: SourceFile | ModuleBlock | ScopeBlock;
    readonly provideClause?: NamedProvideBindings;
    readonly moduleSpecifier?: Expression;
    readonly registryName?: StringLiteral; // NEW: Optional 'in registryName' clause
}

export interface ConsumeDeclaration extends Statement {
    readonly kind: SyntaxKind.ConsumeDeclaration;
    readonly parent: SourceFile | ModuleBlock | ScopeBlock;
    readonly consumeClause?: ConsumeClause;
    readonly moduleSpecifier: Expression;
    readonly registryName?: StringLiteral; // NEW: Optional 'in registryName' clause
}
```

**Testing:** Ensure types.ts compiles without errors.

---

### Step 2: Parser Updates
**File:** `src/compiler/parser.ts`

Update parsing functions to handle `in 'registryName'` syntax:

**For `parseProvideDeclaration()`:**
- After parsing `provideClause`, check for `in` keyword
- If found, parse string literal as registry name
- Store in `registryName` property

**For `parseConsumeDeclaration()`:**
- After parsing `consumeClause`, check for `in` keyword
- If found, parse string literal as registry name
- Store in `registryName` property

**Parser pseudo-code:**
```typescript
function parseProvideDeclaration() {
    const start = getNodePos();
    const decorators = parseDecorators();
    const modifiers = parseModifiers();
    expectKeyword(SyntaxKind.ProvideKeyword);
    
    const provideClause = parseProvideClause();
    let moduleSpecifier: Expression | undefined;
    
    if (parseOptional(SyntaxKind.FromKeyword)) {
        moduleSpecifier = parseModuleSpecifier();
    }
    
    // NEW: Parse optional 'in registryName'
    let registryName: StringLiteral | undefined;
    if (parseOptional(SyntaxKind.InKeyword)) {
        registryName = parseStringLiteral();
    }
    
    parseSemicolon();
    return finishNode(
        factory.createProvideDeclaration(
            decorators,
            modifiers,
            provideClause,
            moduleSpecifier,
            registryName  // NEW parameter
        ),
        start
    );
}
```

**Testing:** 
- Parse `provide { x };` (no registry)
- Parse `provide { x } in 'myRegistry';` (with registry)
- Ensure grammar errors are reported for invalid syntax

---

### Step 3: Factory Updates
**File:** `src/compiler/factory/nodeFactory.ts`

Add `registryName` parameter to factory functions:

```typescript
createProvideDeclaration(
    decorators: readonly Decorator[] | undefined,
    modifiers: readonly ModifierLike[] | undefined,
    provideClause: NamedProvideBindings | undefined,
    moduleSpecifier: Expression | undefined,
    registryName: StringLiteral | undefined  // NEW
): ProvideDeclaration;

createConsumeDeclaration(
    decorators: readonly Decorator[] | undefined,
    modifiers: readonly ModifierLike[] | undefined,
    consumeClause: ConsumeClause | undefined,
    moduleSpecifier: Expression,
    registryName: StringLiteral | undefined  // NEW
): ConsumeDeclaration;

updateProvideDeclaration(
    node: ProvideDeclaration,
    decorators: readonly Decorator[] | undefined,
    modifiers: readonly ModifierLike[] | undefined,
    provideClause: NamedProvideBindings | undefined,
    moduleSpecifier: Expression | undefined,
    registryName: StringLiteral | undefined  // NEW
): ProvideDeclaration;

updateConsumeDeclaration(
    node: ConsumeDeclaration,
    decorators: readonly Decorator[] | undefined,
    modifiers: readonly ModifierLike[] | undefined,
    consumeClause: ConsumeClause | undefined,
    moduleSpecifier: Expression,
    registryName: StringLiteral | undefined  // NEW
): ConsumeDeclaration;
```

**Testing:** Ensure factory creates and updates nodes correctly.

---

### Step 4: Checker/Binder Updates
**File:** `src/compiler/checker.ts` and `src/compiler/binder.ts`

#### Binder Changes:
- Track registry names defined in each scope
- Build a registry name table for validation

#### Checker Changes:
- Validate registry names when present
- Ensure consume statements target valid registries
- Error messages for:
  - Undefined registry names
  - Conflicting registry definitions
  - Invalid registry usage

**Validation Logic:**
```
1. For each scope, collect all defined registries from provide statements
2. Default registry (unnamed) always exists
3. When consuming, verify the target registry exists
4. Registry names must be string literals
```

**Testing:**
- Valid: `provide { x }; consume { x } in 'reg'; // Error: registry doesn't exist`
- Valid: `provide { x } in 'reg'; consume { x } in 'reg';`
- Valid: `provide { x }; consume { x };` (default registry)

---

### Step 5: Transformer Updates
**File:** `src/compiler/transformers/ts.ts`

Update transformer to:
- Preserve registry names in output
- Handle registry-scoped consumption/provision
- Ensure registry names don't conflict during transformation

**Testing:** Verify generated output includes registry information.

---

### Step 6: Test Suite
**File:** `tests/cases/compiler/scope/passing/registrySupport.ts`

Create comprehensive test cases:

```typescript
// @target: esnext
// @module: es2022
// @strict: true

scope testScope {
    // Default registry
    const version = "1.0.0";
    provide { version };
    
    // Named registry
    const appName = "MyApp";
    provide { appName } in 'appRegistry';
    
    // Consume from default registry
    consume { version };
    
    // Consume from named registry
    consume { appName } in 'appRegistry';
}

// Error cases
// consume { version } in 'nonexistent';  // Should error
// provide { x } in 123;  // Should error: must be string literal
```

**Test Validation:**
- No compilation errors for valid syntax
- Proper error messages for invalid syntax
- All baselines pass

---

## Success Criteria for Phase 1

- [ ] All AST updates compile without errors
- [ ] Parser correctly handles `in 'registryName'` syntax
- [ ] Factory creates and updates nodes with registry names
- [ ] Binder tracks registry definitions
- [ ] Checker validates registry usage
- [ ] Transformer preserves registry information
- [ ] All scope tests pass (270+ tests)
- [ ] New registry tests pass
- [ ] No lint errors
- [ ] Code formatted correctly

---

## Next Phases (Future)

### Phase 2: Module Import Syntax
- Add `from module 'path'` distinction from `from 'path'`
- Create separate AST handling for module imports
- Validation that `from module` only works in scopes

### Phase 3: Registry-to-Registry Transfers
- Support `provide { x } from 'regA' in 'regB'`
- Implement registry aliasing/re-exporting
- Cross-registry consumption chains

---

## Notes

- **Backwards Compatibility**: Default registry (unnamed) maintains current behavior
- **Scope Association**: Registries are always scoped to their containing scope/module
- **No Global Registries**: Registries cannot be accessed across scope boundaries
- **Progressive**: Each phase can be tested independently before moving to the next
