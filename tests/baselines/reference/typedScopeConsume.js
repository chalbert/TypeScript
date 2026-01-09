//// [tests/cases/compiler/scope/passing/typedScopeConsume.ts] ////

//// [typedScopeConsume.ts]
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

scope typedConsumer {
    // This should have correct type inference
    consume { userData, config } from typedSource;
}

export {};

//// [typedScopeConsume.js]
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var typedSource = { name: "typedSource", __provided_userData: userData, __provided_config: config, __provided_version: version, consume: function (key) { switch (key) {
        case "userData": return this.__provided_userData;
        case "config": return this.__provided_config;
        case "version": return this.__provided_version;
        default: throw new Error("Unknown key '" + key + "'. Available keys: 'userData', 'config', 'version'");
    } } };
var typedConsumer = { name: "typedConsumer", consume: function (key) { throw new Error("No values provided in this scope"); } };
