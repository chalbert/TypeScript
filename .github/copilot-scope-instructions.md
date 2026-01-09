# TypeScript Scope/Consume/Provide Development Guidelines

This document provides comprehensive development guidelines for maintaining the TypeScript scope/consume/provide syntax feature.

## Primary Documentation Reference

**ALWAYS refer to [SCOPE_SYNTAX.md](../SCOPE_SYNTAX.md) for complete syntax documentation.**

This instruction guide focuses on development workflow, not syntax details. The syntax documentation is the authoritative source for:
- All supported syntax patterns
- Error codes and messages  
- Complete examples and use cases
- Positioning rules and restrictions

## Development Workflow

### 🚨 MANDATORY Steps Before Finishing

1. **Build verification**: `npx hereby local` - MUST complete without errors
2. **Full test suite**: `npx hereby runtests-parallel` - MANDATORY even if takes 15+ minutes  
3. **Linting**: `npx hereby lint` - Fix ALL issues, no exceptions
4. **Code formatting**: `npx hereby format` - MUST be final step
5. **Documentation updates**: Update SCOPE_SYNTAX.md if syntax changes

### Test Classification Rules

**tests/cases/compiler/scope/failing/**: Tests that SHOULD produce compile errors
- Syntax validation errors (malformed provides, consume positioning)
- Conflict detection (consume vs local declarations)
- Invalid usage patterns
- Examples: `provideMalformedSyntax.ts`, `consumeConflicts.ts`

**tests/cases/compiler/scope/passing/**: Tests that SHOULD compile successfully  
- Valid syntax patterns
- Correct usage examples
- Runtime behavior demonstrations
- Examples: `scopeBasicSyntax.ts`, `mixedStatements.ts`, `scopeProvideConsume.ts`

### Baseline Management Workflow

1. **Expect new baselines** when changing test syntax or implementation
2. **Run specific tests**: `npx hereby runtests --tests=path/to/test.ts`
3. **Accept baselines**: `npx hereby baseline-accept` after verifying changes are correct
4. **Never commit failing tests** - all tests must pass before finishing

## Implementation Guidelines

### Code Changes Pattern

1. **Parser updates**: `src/compiler/parser.ts` - Handle new/changed syntax
2. **Type definitions**: `src/compiler/types.ts` - Update interfaces and factory signatures  
3. **Validation logic**: `src/compiler/checker.ts` - Add/modify validation rules
4. **Visitor updates**: `src/compiler/visitorPublic.ts` - Update AST traversal
5. **Factory functions**: `src/compiler/factory/nodeFactory.ts` - Create/update node constructors

### Testing Requirements

**For every feature change:**
- Create failing tests for invalid syntax/usage
- Create passing tests for valid syntax/usage  
- Update unit tests in `src/testRunner/unittests/scopeAst.ts`
- Verify baselines reflect intended behavior
- Test edge cases and error conditions

**Test naming conventions:**
- Descriptive names: `consumeOrderingValid.ts`, `scopeConflictDetection.ts`
- Clear purpose: What specific behavior is being tested
- Consistent structure: Setup → Test → Assertions

### Documentation Maintenance

**ALWAYS update SCOPE_SYNTAX.md when:**
- Adding new syntax patterns
- Removing deprecated syntax  
- Changing error codes or messages
- Adding new validation rules
- Modifying runtime behavior

**Documentation quality standards:**
- Clear, unambiguous examples
- Both valid and invalid usage patterns
- Complete error code reference
- Realistic variable names (avoid type-like names like `number`)
- Comprehensive coverage of all features

## Error Handling Standards

### Error Code Management
- **TS1550**: Consume positioning at module level
- **TS1551**: Consume positioning at scope level  
- **TS1552**: Consume conflicts with local declarations
- **TS1005/TS1003/TS1128**: Malformed provide syntax

### Error Message Quality
- Clear problem description
- Actionable solution when possible
- Consistent with TypeScript's existing error patterns
- Reference line numbers and specific syntax elements

## Performance & Quality Assurance

### Build Performance
- **Parser efficiency**: Minimal lookahead, efficient token checks
- **AST size**: Keep node structures minimal
- **Memory usage**: Avoid unnecessary intermediate objects

### Code Quality Checks
- **Type safety**: All changes must be fully typed
- **Error recovery**: Parser must handle malformed syntax gracefully
- **Edge cases**: Test boundary conditions and unusual inputs
- **Backward compatibility**: Don't break existing valid code

## Feature Development Process

### Adding New Features
1. **Document first**: Add syntax to SCOPE_SYNTAX.md with examples
2. **Parser implementation**: Handle new syntax in parseProvideDeclaration/parseConsumeDeclaration
3. **Type updates**: Update interfaces and factory functions
4. **Validation rules**: Add checker logic with appropriate error codes
5. **Test creation**: Both passing and failing test cases
6. **Baseline acceptance**: Verify and accept new test outputs
7. **Full test run**: MANDATORY `npx hereby runtests-parallel`

### Removing Features (like string literal provides)
1. **Parser cleanup**: Remove parsing logic for deprecated syntax
2. **Type updates**: Remove deprecated types from interfaces
3. **Test migration**: Update existing tests to use supported syntax
4. **Baseline updates**: Accept new baselines reflecting changes
5. **Documentation**: Update SCOPE_SYNTAX.md, remove deprecated examples
6. **Unit test fixes**: Update AST tests for new syntax patterns

## Debugging & Troubleshooting

### Common Issues
- **Parse errors**: Check token sequences and AST structure
- **Type errors**: Verify interface changes are consistent across files
- **Test failures**: Review baseline diffs for unexpected changes
- **Build failures**: Address TypeScript compiler errors first

### Debug Techniques
```typescript
// Temporary debug code (REMOVE BEFORE COMMITTING)
// @ts-ignore DEBUG CODE ONLY, REMOVE ME WHEN DONE
console.log(`Got node with kind = ${SyntaxKind[node.kind]}`);
```

### Validation Process
1. **Local verification**: Test changes work as expected
2. **Edge case testing**: Verify error conditions and boundary cases
3. **Integration testing**: Ensure changes don't break existing functionality
4. **Performance check**: No significant compilation slowdown
5. **Documentation accuracy**: All examples in docs actually work

## Maintenance Checklist

### Before Every Commit
- [ ] All code changes compile successfully (`npx hereby local`)
- [ ] All tests pass (`npx hereby runtests-parallel`) 
- [ ] No lint errors (`npx hereby lint`)
- [ ] Code is formatted (`npx hereby format`)
- [ ] SCOPE_SYNTAX.md is updated if needed
- [ ] Test classification is correct (failing/ vs passing/)
- [ ] Baselines are accepted and verified
- [ ] No debug code or temporary changes remain

### Code Review Focus Areas
- Parser logic correctness and error handling
- Type safety and interface consistency  
- Test coverage of new/changed functionality
- Documentation accuracy and completeness
- Performance impact assessment
- Backward compatibility verification

This workflow ensures consistent, high-quality development of the scope/consume/provide feature while maintaining TypeScript's standards for reliability and performance.

## Testing Patterns

### Test Structure Overview
- **Location**: `tests/cases/compiler/scope/`
- **failing/**: Tests demonstrating syntax errors and validation failures
- **passing/**: Tests demonstrating correct syntax and successful compilation  
- **File naming**: Descriptive names reflecting specific test purpose

### Valid Test Examples (reference SCOPE_SYNTAX.md for complete syntax)
```typescript
// Refer to SCOPE_SYNTAX.md for all syntax examples
// Tests should demonstrate the documented patterns
```

## Feature Development Process