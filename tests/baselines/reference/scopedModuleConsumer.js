//// [tests/cases/compiler/scope/passing/scopedModuleConsumer.ts] ////

//// [scopedModuleConsumer.ts]
// Test scoped module that consumes values from another scoped module

// This would come from importing the scoped module provider
// For the test, we'll simulate the consumption of the scoped module values

// In a real implementation, this would consume from an imported scoped module
consume { config, settings };

// Now config and settings should be available with their types
const configValue = config;    // Should be { apiUrl: string; timeout: number; }
const settingsValue = settings; // Should be { theme: string; language: string; }

export {};

//// [scopedModuleConsumer.js]
"use strict";
// Test scoped module that consumes values from another scoped module
Object.defineProperty(exports, "__esModule", { value: true });
// Now config and settings should be available with their types
var configValue = _a.config; // Should be { apiUrl: string; timeout: number; }
var settingsValue = _a.settings; // Should be { theme: string; language: string; }
