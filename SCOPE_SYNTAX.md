# TypeScript Scope Syntax Documentation

This document provides comprehensive documentation for TypeScript's scope, consume, and provide syntax.

## Table of Contents

- [Overview](#overview)
- [Scope Declarations](#scope-declarations)
- [Provide Declarations](#provide-declarations)
- [Consume Declarations](#consume-declarations)
- [Module-Level Provides](#module-level-provides)
- [Scope Runtime Behavior](#scope-runtime-behavior)
- [Positioning Rules](#positioning-rules)
- [Conflict Detection](#conflict-detection)
- [Error Messages](#error-messages)
- [Examples](#examples)

## Overview

The scope syntax in TypeScript allows you to create isolated namespaces with explicit data exchange through `provide` and `consume` declarations. This provides a way to:

- Create isolated execution contexts
- Explicitly declare what data flows in and out of scopes
- Maintain clear boundaries between different parts of your code
- Enable module-level provides for scoped modules

## Scope Declarations

### Basic Syntax

```typescript
// Named scope
scope scopeName {
    // Scope body with statements
}

// Anonymous scope (also supported)
scope {
    // Scope body with statements
}
```

### Example

```typescript
scope dataProcessing {
    const rawData = [1, 2, 3, 4, 5];
    const processed = rawData.map(x => x * 2);
    provide { processed };
}
```

## Provide Declarations

Provide declarations export values from a scope to make them available for consumption by other parts of the code.

### Named Provides with Export Specifier Syntax

Provide declarations use **export specifier syntax** (similar to `export { ... }`), **not** object literal syntax.

```typescript
provide { identifier1, identifier2, identifier3 };
provide { identifier1 as alias1, identifier2 };
provide * from 'module';
provide { specificValue } from 'module';
```

### Basic Named Provide

```typescript
scope myScope {
    const value = 42;
    const message = "Hello";
    
    // Provide existing identifiers
    provide { value, message };
}
```

### Provide with Aliases

```typescript
scope myScope {
    const internalValue = 42;
    
    // Provide with different external name
    provide { internalValue as value };
}
```

### Provide from External Modules

```typescript
scope myScope {
    // Re-export all from external module
    provide * from 'lodash';
    
    // Re-export specific items from external module
    provide { debounce, throttle } from 'lodash';
    
    // Re-export with alias from external module
    provide { debounce as delay } from 'lodash';
}
```

### ❌ Invalid Provide Syntax

```typescript
// WRONG: Object literal syntax is not allowed
provide { value: 42 };           // Error: TS1005, TS1003, TS1128

// WRONG: Must define identifier first
provide { undefinedValue };      // Error: Cannot find name 'undefinedValue'
```

## Consume Declarations

Consume declarations import values that have been provided by scopes, making them available within the current scope.

### Consume Syntax Variations

```typescript
// Basic named imports
consume { value, message };

// Consume with aliases
consume { value as numericValue, message as text };

// Type-only consume (for TypeScript types)
consume { type MyType, interface IConfig };
```

### Consume at Scope Top Level

When inside a scope declaration, consume statements can appear at the beginning, but only after any provide statements. **Important**: Values provided before consume statements must be re-exports from external modules, and consumed values must have been provided from outside the current module.

```typescript
// File: external-provider.ts
scope externalProvider {
    const externalValue = 42;
    const baseValue = 100;
    const userData = { id: 1, name: 'John' };
    
    provide { externalValue, baseValue, userData };
}

// File: consumer.ts  
scope myScope {
    // ✅ Valid: provides first (re-export from external module), then consumes
    provide * from './external-provider';   // Make external values accessible within this scope
    provide { utilityFunction } from './utils';
    consume { externalValue };  // Now accessible via re-export above
    
    const localValue = externalValue * 2;
    provide { localValue };
}

scope anotherScope {
    // ✅ Valid: consumes at top when no provides
    provide * from './external-provider';   // Make external values accessible
    consume { baseValue };  // Accessible via re-export above
    
    const processed = baseValue + 1;
    provide { processed };
}

// ✅ Valid: Multiple re-exports before consume
scope reExportScope {
    provide * from './external-provider';   // Make external values accessible
    provide * from './helpers';
    provide { config } from './config';
    consume { userData };  // Accessible via re-export above
    
    const processedData = processUser(userData, config);
    provide { processedData };
}
```
```

### Runtime Consume via scope.consume()

For dynamic consumption, you can use the async runtime method on a named scope:

```typescript
scope dataProvider {
    const message = "Hello";
    const count = 42;
    provide { message, count };
}

// Runtime consumption using the scope name (async)
const text = await dataProvider.consume('message');
const num = await dataProvider.consume('count');
```

### Basic Consume

```typescript
// At module level
consume { value, message };

const result = value + 10; // Uses consumed value
console.log(message);      // Uses consumed message
```

### Consume with Aliases

```typescript
consume { value as externalValue };

const result = externalValue * 2; // Uses aliased name
```

### Consume in Scope Declarations

```typescript
scope processingScope {
    provide { rawData } from './data-source';  // Make external data accessible
    consume { rawData };  // Must be at very top of scope
    
    const processed = rawData.map(x => x * 2);
    provide { processed };
}
```

## Module-Level Provides

You can have provide statements at the module level, outside of any scope:

```typescript
// Module-level provides
provide "moduleString";
provide { exportedValue, exportedFunction };

// Regular module code
const localValue = 42;
function localFunction() { return "hello"; }

// More module-level provides
provide { localValue as value };
provide * from 'external-module';
```

### Scoped Modules

A module can be declared as scoped, affecting how provides work:

```typescript
// In a file marked as scoped module
export const value = 42;
provide { value };  // Module-level provide in scoped context
```

## Scope Runtime Behavior

### Empty Scopes

Scopes can be completely empty - this is valid syntax:

```typescript
scope emptyScope {
    // No content at all - perfectly valid
}

scope anotherEmpty {
}
```

### Scope as Value

You can assign a scope identifier to a variable, and provided values are accessible through the async consume method:

```typescript
scope myScope {
    const internalValue = 42;  // Internal variable - not accessible externally
    const message = "Hello";
    provide { message };       // Only this is accessible via consume method
}

// ✅ Valid: scope can be assigned to a variable
const scopeRef = myScope;  
const result = await myScope.consume('message');   // ✅ Valid: accessing provided value via async consume
const invalid = myScope.message;  // ❌ Error: direct property access not allowed
const alsoInvalid = await myScope.consume('internalValue');  // ❌ Error: not provided
```


### Module vs Script Behavior

Scope syntax affects whether a file is treated as a module or script:

```typescript
// File with scope syntax is automatically treated as module
scope test {
    let value = 42;
}

// 'this' at module level is undefined
console.log(this); // undefined in module context
console.log(typeof this); // "undefined"

// Variables don't become global
var moduleVar = "not global";
// moduleVar does not appear on window/global object
```

```typescript  
// File without scope syntax may be script context
var globalVar = "I am global";

// 'this' at script level points to global object
console.log(this); // global object (window in browser)
console.log(typeof this); // "object"

// Variables become global properties
declare var window: any;
console.log(window.globalVar); // "I am global"
```

## Data Flow Requirements

The scope system has specific requirements for how data flows between scopes and modules:

### Value Availability Rules

1. **Consumed values must be provided externally**: Any value consumed in a scope must have been provided from outside the current module
2. **Provides before consume must be re-exports**: In scope declarations, any provide statements before consume statements must be re-exports from external modules (using `from 'module'` syntax)
3. **Local declarations come after consume**: Local variable/function declarations must appear after all consume statements in a scope

### Cross-Module Provide/Consume Pattern

```typescript
// File: data-provider.ts - Scope module that provides data
scope dataProvider {
    const processedData = [1, 2, 3].map(x => x * 2);
    const config = { version: '1.0' };
    
    provide { processedData, config };
}

// File: data-consumer.ts - Module that consumes the data
// Import the data provider to make its exports available
provide * from './data-provider';

scope dataProcessor {
    // Re-export utilities and external data before consuming
    provide { formatData } from './formatters';
    provide { processedData, config } from './data-provider';
    
    // Consume data provided by data-provider.ts
    consume { processedData, config };
    
    const formatted = formatData(processedData);
    const result = { data: formatted, config };
    
    provide { result };
}

// File: main.ts - Entry point that connects the modules
provide * from './data-consumer';  // Make dataProcessor's exports available

// Use runtime consumption to access the final result
scope main {
    provide { result } from './data-consumer';  // Make result accessible
    consume { result };
    
    console.log('Final result:', result);
}
```

### Scoped Module Bootstrap

Scoped modules are bootstrapped through scope declarations - this is the only way to initially provide values to a scoped module:

```typescript
// File: scoped-module.ts - A scoped module
const bootstrap = true;  // This makes it a scoped module

scope initializer {
    // This scope provides the initial values for the module
    const initialData = fetchInitialData();
    provide { initialData };
}

// Later scopes can consume the initially provided data
scope processor {
    provide { initialData } from './initializer';  // Make initial data accessible
    consume { initialData };  // Available because initializer provided it
    
    const processed = transform(initialData);
    provide { processed };
}
```

## Positioning Rules

Consume declarations have strict positioning requirements similar to import statements.

### Module Level Positioning

At the module level, consume declarations must appear:
1. After import declarations
2. Before other statements (except other consume declarations)

```typescript
// ✅ Valid ordering
import fs from 'fs';
import { readFile } from 'fs/promises';
consume { config };
consume { settings };

const app = express(); // Other statements come after

// ❌ Invalid ordering
import fs from 'fs';
const app = express(); // Other statement
consume { config };    // Error: TS1550
```

### Scope Level Positioning

Within scope declarations, consume statements must appear before other statements, but can follow provide statements. **Data Flow Rule**: Provides before consume must be re-exports from external modules, and consumed values must be provided from outside the current module.

```typescript
// File: data-source.ts - Provides the data
scope dataSource {
    const value = 42;
    const externalData = [1, 2, 3];
    const userInput = { query: 'search' };
    
    provide { value, externalData, userInput };
}

// File: processor.ts - Consumes and processes the data
// ✅ Valid: consume at top of scope
scope myScope {
    provide * from './data-source';         // Make external data accessible within this scope
    consume { value };                      // Now accessible via re-export above
    
    const processed = value * 2;
    provide { processed };
}

// ✅ Valid: re-export provides before consume
scope myScope {
    provide * from './data-source';         // Make external data accessible
    provide { helperFunction } from './utils';  // Re-export from external module
    consume { value };                      // Accessible via re-export above
    
    const processed = value * 2;
}

// ✅ Valid: multiple re-exports and external consumes
scope myScope {
    provide * from './data-source';         // Make external data accessible
    provide * from './helpers';             // Re-export all from helpers
    provide { config } from './config';     // Re-export specific from config
    consume { externalData };               // Accessible via re-export above
    consume { userInput };                  // Accessible via re-export above
    
    const processed = processData(externalData, userInput, config);
    provide { processed };
}

// ❌ Invalid: consume after other statements
scope myScope {
    const temp = 42;       // Other statement first
    consume { value };     // Error: TS1551
}

// ❌ Invalid: providing undeclared local values before consume
scope myScope {
    provide { temp };      // Error: temp is not declared and can't be declared before consume
    consume { value };     // Error: TS1551
}
```

### Positioning Error Messages

- **TS1550**: "A 'consume' declaration can only be used at the top level of a module."
- **TS1551**: "A 'consume' declaration can only be used at the top level of a scope declaration."

## Conflict Detection

Consume declarations are checked for conflicts with local declarations to prevent naming collisions.

### Conflict Rules

1. **Conflicts with local declarations**: ❌ Not allowed
2. **Conflicts with imports**: ✅ Allowed (both reference external sources)
3. **Multiple consume declarations**: ✅ Allowed (same identifier can be consumed multiple times)

### Examples

```typescript
// ❌ Conflict with local declaration
consume { config };
const config = "local";  // Error: TS1552

// ❌ Conflict with local function
consume { helper };
function helper() {}     // Error: TS1552

// ✅ No conflict with imports
import { value } from 'module';
consume { value };       // Allowed

// ✅ Multiple consumes allowed
consume { data };
consume { data };        // Allowed
```

### Conflict Error Message

- **TS1552**: "Consume declaration conflicts with local declaration of 'identifier'."

## Error Messages

### Syntax Errors

| Code | Message | Cause |
|------|---------|-------|
| TS1005 | ',' expected. | Using object literal syntax in provide: `provide { value: 42 }` |
| TS1003 | Identifier expected. | Using object literal syntax in provide: `provide { value: 42 }` |
| TS1128 | Declaration or statement expected. | Using object literal syntax in provide: `provide { value: 42 }` |

### Positioning Errors

| Code | Message | Description |
|------|---------|-------------|
| TS1550 | A 'consume' declaration can only be used at the top level of a module. | Consume not properly positioned at module level |
| TS1551 | A 'consume' declaration can only be used at the top level of a scope declaration. | Consume not at top of scope declaration |

### Conflict Errors

| Code | Message | Description |
|------|---------|-------------|
| TS1552 | Consume declaration conflicts with local declaration of 'identifier'. | Consume identifier conflicts with local variable/function |

### Common Error Patterns

#### Malformed Provide Syntax

```typescript
// ❌ Object literal syntax not allowed  
scope badProvide {
    provide { value: 42 };        // TS1005, TS1003, TS1128 - should be provide { value } after declaring value
}
```

#### Consume Ordering Violations

```typescript
// ❌ Consume not at module top
import './module';
const value = 42;
consume { config };               // TS1550: Must be at top level

// ❌ Consume not at scope top (after non-provide/consume statements)
scope badOrder {
    const temp = 1;               // Non-provide/consume statement
    consume { value };            // TS1551: Must come before other statements
    provide { temp };
}

// ✅ Valid: provides before consume
scope goodOrder {
    provide { exportValue };      // Provides allowed first
    consume { value };            // Then consume
    const temp = 1;               // Then other statements
}
```

#### Consume Conflicts

```typescript
// ❌ Conflicts with local variables
consume { data };
const data = [1, 2, 3];           // TS1552: Conflict

// ❌ Conflicts with functions
consume { helper };
function helper() { }             // TS1552: Conflict

// ❌ Conflicts with imports would be flagged similarly
import { config } from './config';
consume { config };               // May cause conflict depending on implementation
```

#### Scope as Value Errors

```typescript
scope myScope {
    const internalValue = 42;  // Internal variable
    const message = "Hello";   // Internal variable
    provide { message };       // Only message is provided
}

// ✅ Valid: scope can be assigned to variables
const ref = myScope;              // Valid: scope assignment

// ✅ Valid: accessing provided values via async consume
const providedMsg = await myScope.consume('message');  // Valid: message was provided

// ❌ Error: direct property access not allowed
const invalid1 = myScope.message;  // Error: must use async consume method
const invalid2 = myScope.internalValue;  // Error: direct property access not allowed
const invalid3 = await myScope.consume('internalValue');  // Error: internalValue not provided
```

## Examples

### Mixed Statement Patterns

```typescript
scope mixedStatements {
    provide { initialValue } from './external-data';   // Re-export external value
    provide { baseValue } from './base-provider';      // Re-export base value
    consume { initialValue, baseValue };               // Then consume both
    
    const computed = baseValue * 2;
    let mutable = 10;
    
    function helper(x: number): number {
        return x + mutable;
    }
    
    const result = helper(computed);
    provide { result, helper };  // More provides after other statements
}
```

### Re-exports with Wildcard

```typescript
scope reExportExample {
    // Re-export everything from lodash
    provide * from 'lodash';
    
    // Re-export specific items with renaming
    provide { debounce as delay, throttle } from 'lodash';
    
    // Mix with local provides
    const localValue = 42;
    provide { localValue };
}
```

### Runtime Consumption

```typescript
// Define a scope with provides
scope dataScope {
    const message = "Hello TypeScript";
    const count = 100;
    const items = [1, 2, 3];
    
    provide { message, count, items };
}

// Runtime consumption using async scopeName.consume(key)
const text = await dataScope.consume('message');
const num = await dataScope.consume('count');
const list = await dataScope.consume('items');
```

### Empty and Minimal Scopes

```typescript
// Completely empty scope
scope empty {
}

// Scope with only provides
scope onlyProvides {
    provide "just a string";
    provide { someExistingVar };
}

// Scope with only consumes
scope onlyConsumes {
    provide { externalValue } from './external-source';  // Make external value accessible
    consume { externalValue };
    // Uses externalValue but doesn't provide anything
    console.log(externalValue);
}
```

### Complete Working Example

```typescript
import { readFile } from 'fs/promises';
const externalConfig = { timeout: 5000 };
provide { externalConfig as globalConfig };
consume { globalConfig };

// Data processing scope
scope dataProcessor {
    provide { rawData } from './raw-data-source';  // Make external data accessible
    consume { rawData };
    
    const cleaned = rawData.filter(x => x != null);
    const processed = cleaned.map(x => x * 2);
    
    provide { processed, cleaned };
}

// Configuration scope  
scope configLoader {
    const defaultConfig = { timeout: 5000, retries: 3 };
    const userConfig = JSON.parse(readFileSync('config.json', 'utf8'));
    const config = { ...defaultConfig, ...userConfig };
    
    provide { config as globalConfig };
}

// API scope
scope apiHandler {
    provide * from './data-processor';      // Make processed data accessible
    provide { globalConfig } from './config-loader';  // Make config accessible
    consume { processed, globalConfig };
    
    async function handleRequest() {
        return {
            data: processed,
            config: globalConfig
        };
    }
    
    provide { handleRequest };
}

export {};
```

### Error Examples

```typescript
// ❌ Syntax Error: Object literal in provide
scope badScope1 {
    provide { value: 42 };  // TS1005, TS1003, TS1128
}

// ❌ Positioning Error: Consume after other statements
scope badScope2 {
    const temp = 1;
    consume { value };      // TS1551
}

// ❌ Positioning Error: Consume after non-import at module level
const app = express();
consume { config };         // TS1550

// ❌ Conflict Error: Consume conflicts with local
consume { data };
const data = [1, 2, 3];     // TS1552

// ❌ Reference Error: Providing undefined identifier
scope badScope3 {
    provide { undefinedValue }; // TS2304: Cannot find name
}
```

### Best Practices

1. **Keep scopes focused**: Each scope should have a single, clear responsibility
2. **Use descriptive names**: Scope and identifier names should clearly indicate their purpose
3. **Minimize consumed data**: Only consume what you actually need
4. **Group related scopes**: Organize scopes logically within your module
5. **Follow positioning rules**: Place consume statements at the correct positions
6. **Avoid conflicts**: Use aliases if needed to prevent naming conflicts

### Advanced Patterns

#### Scope Composition

```typescript
// Data processing pipeline
scope dataIngestion {
    const rawData = await fetchData();
    provide { rawData };
}

scope dataValidation {
    provide { rawData } from './data-ingestion';  // Make raw data accessible
    consume { rawData };
    
    const validated = rawData.filter(isValid);
    provide { validated as cleanData };
}

scope dataTransformation {
    provide { cleanData } from './data-validation';  // Make clean data accessible
    consume { cleanData };
    
    const transformed = cleanData.map(transform);
    provide { transformed as finalData };
}
```

#### Module Re-exports

```typescript
scope utilityExports {
    // Re-export utilities from multiple modules
    provide { debounce, throttle } from 'lodash';
    provide { format, parse } from 'date-fns';
    provide * from './custom-utils';
}
```

This syntax provides a powerful way to organize code with explicit data flow while maintaining TypeScript's type safety and tooling support.