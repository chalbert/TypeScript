//// [tests/cases/compiler/scope/passing/scopedModuleConsume.ts] ////

//// [scopedModuleConsume.ts]
// Test that scoped modules generate consume methods with proper types

const config = { apiUrl: "https://api.com", timeout: 5000 };
const settings = { theme: "dark", language: "en" };

provide { config, settings };

// Test consume statement with destructuring syntax - at module level
consume { config, settings };

export {};

function useConfiguration() {
    // Now config and settings are available with proper types from module-level consume
    const configValue = config;    // Should be { apiUrl: string; timeout: number; }
    const settingsValue = settings; // Should be { theme: string; language: string; }
    
    return { configValue, settingsValue };
}

//// [scopedModuleConsume.js]
"use strict";
// Test that scoped modules generate consume methods with proper types
Object.defineProperty(exports, "__esModule", { value: true });
var config = { apiUrl: "https://api.com", timeout: 5000 };
var settings = { theme: "dark", language: "en" };
function useConfiguration() {
    // Now config and settings are available with proper types from module-level consume
    var configValue = config; // Should be { apiUrl: string; timeout: number; }
    var settingsValue = settings; // Should be { theme: string; language: string; }
    return { configValue: configValue, settingsValue: settingsValue };
}
