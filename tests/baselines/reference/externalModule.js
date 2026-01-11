//// [tests/cases/compiler/scope/passing/externalModule.ts] ////

//// [externalModule.ts]
const version = "1.0.0";

provide { version };


//// [externalModule.js]
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var version = "1.0.0";
