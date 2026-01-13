//// [tests/cases/compiler/scope/passing/scopeAnonymous.ts] ////

//// [scopeAnonymous.ts]
// This test is no longer needed as anonymous scopes are not supported
// Scope declarations must have a name

// Basic named scope with named export provide
scope namedScope {
  const service = "service-value";
  provide { service };
}


//// [scopeAnonymous.js]
// This test is no longer needed as anonymous scopes are not supported
// Scope declarations must have a name
// Basic named scope with named export provide
scope;
namedScope;
{
    var service_1 = "service-value";
}
