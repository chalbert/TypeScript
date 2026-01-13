//// [tests/cases/compiler/scope/passing/scopeReExports.ts] ////

//// [scopeReExports.ts]
// Test re-export patterns: provide * from 'module' and provide { name } from 'module'
scope platform {
    provide * from 'auth';
    provide { DatabaseService } from 'db';  
    provide { Logger as AppLogger } from 'logging';
}

export {};

//// [scopeReExports.js]
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Test re-export patterns: provide * from 'module' and provide { name } from 'module'
scope;
platform;
{
}
