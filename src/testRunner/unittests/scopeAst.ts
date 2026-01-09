// import * as ts from "../_namespaces/ts.js";

// describe("unittests:: Scope AST", () => {
//     function assertSyntaxKind(node: ts.Node, expected: ts.SyntaxKind) {
//         assert.strictEqual(node.kind, expected, `Actual: ${ts.Debug.formatSyntaxKind(node.kind)} Expected: ${ts.Debug.formatSyntaxKind(expected)}`);
//     }

//     function parseSourceCode(code: string): ts.SourceFile {
//         return ts.createSourceFile("test.ts", code, ts.ScriptTarget.Latest, /*setParentNodes*/ true);
//     }

//     function getScopeDeclaration(sourceFile: ts.SourceFile): ts.ScopeDeclaration {
//         const statement = sourceFile.statements[0];
//         assert.ok(statement, "Expected at least one statement in source file");
//         assertSyntaxKind(statement, ts.SyntaxKind.ScopeDeclaration);
//         return statement as ts.ScopeDeclaration;
//     }

//     function getProvideDeclaration(scope: ts.ScopeDeclaration, index: number = 0): ts.ProvideDeclaration {
//         assert.ok(scope.body, "Expected scope to have body");
//         assert.ok(scope.body.statements, "Expected scope body to have statements");
//         assert.ok(scope.body.statements.length > index, `Expected scope to have at least ${index + 1} statements`);
//         const statement = scope.body.statements[index];
//         assertSyntaxKind(statement, ts.SyntaxKind.ProvideDeclaration);
//         return statement as ts.ProvideDeclaration;
//     }

//     describe("Named Scope Declaration", () => {
//         it("creates correct AST for named scope with provide statement", () => {
//             const sourceFile = parseSourceCode(`scope app { const plateau = "value"; provide { plateau }; }`);
//             const scope = getScopeDeclaration(sourceFile);

//             // Validate scope declaration structure
//             assertSyntaxKind(scope, ts.SyntaxKind.ScopeDeclaration);
//             assert.ok(scope.name, "Expected scope to have a name");
//             assertSyntaxKind(scope.name!, ts.SyntaxKind.Identifier);
//             assert.strictEqual((scope.name as ts.Identifier).text, "app");

//             // Validate scope body structure
//             assert.ok(scope.body, "Expected scope to have a body");
//             assertSyntaxKind(scope.body, ts.SyntaxKind.ScopeBlock);
//             assert.ok(scope.body.statements, "Expected scope body to have statements");
//             assert.strictEqual(scope.body.statements.length, 2, "Expected two statements in scope (const and provide)");

//             // Validate provide declaration (second statement)
//             const provide = getProvideDeclaration(scope, 1);
//             assertSyntaxKind(provide, ts.SyntaxKind.ProvideDeclaration);
//             assert.ok(provide.exportClause, "Expected provide to have an export clause");
//             assertSyntaxKind(provide.exportClause, ts.SyntaxKind.NamedExports);
//         });

//         it("creates correct AST for named empty scope", () => {
//             const sourceFile = parseSourceCode(`scope app {}`);
//             const scope = getScopeDeclaration(sourceFile);

//             // Validate scope declaration structure
//             assertSyntaxKind(scope, ts.SyntaxKind.ScopeDeclaration);
//             assert.ok(scope.name, "Expected scope to have a name");
//             assertSyntaxKind(scope.name!, ts.SyntaxKind.Identifier);
//             assert.strictEqual((scope.name as ts.Identifier).text, "app");

//             // Validate empty scope body
//             assert.ok(scope.body, "Expected scope to have a body");
//             assertSyntaxKind(scope.body, ts.SyntaxKind.ScopeBlock);
//             assert.ok(scope.body.statements, "Expected scope body to have statements array");
//             assert.strictEqual(scope.body.statements.length, 0, "Expected empty scope to have no statements");
//         });
//     });

//     describe("Anonymous Scope Declaration", () => {
//         it("creates correct AST for anonymous scope with provide statement", () => {
//             const sourceFile = parseSourceCode(`scope { const service = "value"; provide { service }; }`);
//             const scope = getScopeDeclaration(sourceFile);

//             // Validate scope declaration structure
//             assertSyntaxKind(scope, ts.SyntaxKind.ScopeDeclaration);
//             assert.strictEqual(scope.name, undefined, "Expected anonymous scope to have no name");

//             // Validate scope body structure
//             assert.ok(scope.body, "Expected scope to have a body");
//             assertSyntaxKind(scope.body, ts.SyntaxKind.ScopeBlock);
//             assert.ok(scope.body.statements, "Expected scope body to have statements");
//             assert.strictEqual(scope.body.statements.length, 2, "Expected two statements in scope (const and provide)");

//             // Validate provide declaration (second statement)
//             const provide = getProvideDeclaration(scope, 1);
//             assertSyntaxKind(provide, ts.SyntaxKind.ProvideDeclaration);
//             assert.ok(provide.exportClause, "Expected provide to have an export clause");
//             assertSyntaxKind(provide.exportClause, ts.SyntaxKind.NamedExports);
//         });

//         it("creates correct AST for anonymous empty scope", () => {
//             const sourceFile = parseSourceCode(`scope {}`);
//             const scope = getScopeDeclaration(sourceFile);

//             // Validate scope declaration structure
//             assertSyntaxKind(scope, ts.SyntaxKind.ScopeDeclaration);
//             assert.strictEqual(scope.name, undefined, "Expected anonymous scope to have no name");

//             // Validate empty scope body
//             assert.ok(scope.body, "Expected scope to have a body");
//             assertSyntaxKind(scope.body, ts.SyntaxKind.ScopeBlock);
//             assert.ok(scope.body.statements, "Expected scope body to have statements array");
//             assert.strictEqual(scope.body.statements.length, 0, "Expected empty scope to have no statements");
//         });
//     });

//     describe("Multiple Provide Statements", () => {
//         it("creates correct AST for scope with multiple provide statements", () => {
//             const sourceFile = parseSourceCode(`scope platform { const auth = "a"; const db = "b"; provide { auth }; provide { db }; }`);
//             const scope = getScopeDeclaration(sourceFile);

//             // Validate scope declaration structure
//             assertSyntaxKind(scope, ts.SyntaxKind.ScopeDeclaration);
//             assert.ok(scope.name, "Expected scope to have a name");
//             assert.strictEqual((scope.name as ts.Identifier).text, "platform");

//             // Validate multiple statements (2 consts + 2 provides = 4 total)
//             assert.ok(scope.body, "Expected scope to have a body");
//             assert.ok(scope.body.statements, "Expected scope body to have statements");
//             assert.strictEqual(scope.body.statements.length, 4, "Expected exactly four statements in scope");

//             // Validate first provide statement (index 2)
//             const firstProvide = getProvideDeclaration(scope, 2);
//             assertSyntaxKind(firstProvide.exportClause!, ts.SyntaxKind.NamedExports);

//             // Validate second provide statement (index 3)
//             const secondProvide = getProvideDeclaration(scope, 3);
//             assertSyntaxKind(secondProvide.exportClause!, ts.SyntaxKind.NamedExports);
//         });
//     });

//     describe("Provide Declaration Structure", () => {
//         it("creates correct standalone provide declaration structure", () => {
//             const sourceFile = parseSourceCode(`scope test { const value = "val"; provide { value }; }`);
//             const scope = getScopeDeclaration(sourceFile);
//             const provide = getProvideDeclaration(scope, 1); // Second statement is the provide

//             // Validate provide node structure
//             assertSyntaxKind(provide, ts.SyntaxKind.ProvideDeclaration);

//             // Validate export clause is present and correct type
//             assert.ok(provide.exportClause, "Expected provide declaration to have an export clause");
//             assertSyntaxKind(provide.exportClause, ts.SyntaxKind.NamedExports);

//             // Validate parent relationships
//             assert.strictEqual(provide.parent, scope.body, "Expected provide declaration's parent to be the scope body");
//             assert.strictEqual(provide.exportClause.parent, provide as any, "Expected export clause's parent to be the provide declaration");
//         });

//         it("creates correct provide declaration with different identifier values", () => {
//             const testCases = [
//                 { code: `scope { const simple = "s"; provide { simple }; }`, expectedCount: 2 },
//                 { code: `scope { const doubleQuotes = "d"; provide { doubleQuotes }; }`, expectedCount: 2 },
//                 { code: `scope { const specialChars123 = "sc"; provide { specialChars123 }; }`, expectedCount: 2 },
//                 { code: `scope { const empty = ""; provide { empty }; }`, expectedCount: 2 },
//             ];

//             testCases.forEach(testCase => {
//                 const sourceFile = parseSourceCode(testCase.code);
//                 const scope = getScopeDeclaration(sourceFile);
//                 const provide = getProvideDeclaration(scope, 1); // Second statement

//                 assertSyntaxKind(provide.exportClause!, ts.SyntaxKind.NamedExports);
//                 assert.strictEqual(scope.body.statements.length, testCase.expectedCount);
//             });
//         });
//     });

//     describe("Error Cases", () => {
//         it("should create error nodes for malformed syntax", () => {
//             // Test malformed scope without braces - this should create error nodes but still parse
//             const sourceFile = parseSourceCode(`scope app`);

//             // Even with errors, we should get some AST structure
//             assert.ok(sourceFile.statements.length > 0, "Expected parsed statements even with syntax errors");

//             // Check that parse errors are reported
//             assert.ok(sourceFile.parseDiagnostics && sourceFile.parseDiagnostics.length > 0, "Expected parse diagnostics for malformed syntax");
//         });
//     });

//     describe("Node Factory Integration", () => {
//         it("can create scope declaration using factory methods", () => {
//             const scopeName = ts.factory.createIdentifier("testScope");
//             const namedExports = ts.factory.createNamedExports([
//                 ts.factory.createExportSpecifier(false, undefined, "testValue")
//             ]);
//             const provideStatement = ts.factory.createProvideDeclaration(namedExports, undefined);
//             const scopeBody = ts.factory.createScopeBlock([provideStatement]);
//             const scopeDeclaration = ts.factory.createScopeDeclaration(undefined, scopeName, scopeBody);

//             // Validate factory-created nodes
//             assertSyntaxKind(scopeDeclaration, ts.SyntaxKind.ScopeDeclaration);
//             assert.strictEqual((scopeDeclaration.name as ts.Identifier).text, "testScope");
//             assert.strictEqual(scopeDeclaration.body.statements.length, 1);

//             const createdProvide = scopeDeclaration.body.statements[0] as ts.ProvideDeclaration;
//             assertSyntaxKind(createdProvide, ts.SyntaxKind.ProvideDeclaration);
//             assertSyntaxKind(createdProvide.exportClause!, ts.SyntaxKind.NamedExports);
//         });
//     });
// });
