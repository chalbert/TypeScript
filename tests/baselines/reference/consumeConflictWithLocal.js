//// [tests/cases/compiler/scope/failing/consumeConflictWithLocal.ts] ////

//// [consumeConflictWithLocal.ts]
// Test consume declaration conflicts with local declarations

// These should error - consume conflicts with local declaration  
consume { config };
consume { helper };
consume { value };

// This should work - second consume of same identifier is allowed (no local conflict)
consume { validValue };

// Provide values from a scope after consuming to test runtime behavior
scope valueProvider {
    const externalConfig = "external";  
    const externalHelper = () => 99;
    const externalValue = 42;
    const validValue = 100;

    provide { externalConfig as config, externalHelper as helper, externalValue as value, validValue };
}

// Local declarations that create conflicts
const config = "local value";

function helper() {
    return 42;
}

export {};

//// [consumeConflictWithLocal.js]
"use strict";
// Test consume declaration conflicts with local declarations
Object.defineProperty(exports, "__esModule", { value: true });
// Provide values from a scope after consuming to test runtime behavior
scope;
valueProvider;
{
    var externalConfig = "external";
    var externalHelper = function () { return 99; };
    var externalValue = 42;
    var validValue_1 = 100;
}
// Local declarations that create conflicts
var config = "local value";
function helper() {
    return 42;
}
