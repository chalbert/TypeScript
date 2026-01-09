//// [tests/cases/compiler/scope/passing/consumeNoConflictWithImports.ts] ////

//// [consumeNoConflictWithImports.ts]
// Test that consume doesn't conflict with imports (should be allowed)

import fs from 'fs';
consume { fs }; // Should be allowed - consume can reference imported names

consume { config };
import { config } from 'some-module'; // Should be allowed - import and consume of same name

export {};

//// [consumeNoConflictWithImports.js]
"use strict";
// Test that consume doesn't conflict with imports (should be allowed)
Object.defineProperty(exports, "__esModule", { value: true });
