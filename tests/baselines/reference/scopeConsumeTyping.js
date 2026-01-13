//// [tests/cases/compiler/scope/scopeConsumeTyping.ts] ////

//// [scopeConsumeTyping.ts]
// Test that consume method has proper type checking

interface UserData {
    id: number;
    name: string;
    role: string;
}

interface Config {
    environment: string;
    debug: boolean;
}

scope typedSource {
    const userData: UserData = { id: 1, name: "John", role: "admin" };
    const config: Config = { environment: "production", debug: false };
    const version = "1.0.0";
    
    provide { userData, config, version };
}

// Valid consume calls with correct types
const userData = typedSource.consume('userData');
const config = typedSource.consume('config');
const version = typedSource.consume('version');

// Verify types are inferred correctly
const userName: string = userData.name;       // OK
const userId: number = userData.id;           // OK
const env: string = config.environment;       // OK
const isDebug: boolean = config.debug;        // OK
const ver: string = version;                  // OK

// Test method calls work with proper typing
const upperName = userData.name.toUpperCase(); // OK - string method
const configKeys = Object.keys(config);        // OK - object method


//// [scopeConsumeTyping.js]
"use strict";
// Test that consume method has proper type checking
scope;
typedSource;
{
    var userData_1 = { id: 1, name: "John", role: "admin" };
    var config_1 = { environment: "production", debug: false };
    var version_1 = "1.0.0";
}
// Valid consume calls with correct types
var userData = typedSource.consume('userData');
var config = typedSource.consume('config');
var version = typedSource.consume('version');
// Verify types are inferred correctly
var userName = userData.name; // OK
var userId = userData.id; // OK
var env = config.environment; // OK
var isDebug = config.debug; // OK
var ver = version; // OK
// Test method calls work with proper typing
var upperName = userData.name.toUpperCase(); // OK - string method
var configKeys = Object.keys(config); // OK - object method
