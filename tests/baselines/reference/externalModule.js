//// [tests/cases/compiler/scope/passing/externalModule.ts] ////

//// [externalModule.ts]
export const version = "1.0.0";

interface UserData {
    id: number;
    name: string;
    role: string;
}

interface Config {
    environment: string;
    debug: boolean;
}

export const userData: UserData = { id: 1, name: "John", role: "admin" };
export const config: Config = { environment: "production", debug: false };


//// [externalModule.js]
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.config = exports.userData = exports.version = void 0;
exports.version = "1.0.0";
exports.userData = { id: 1, name: "John", role: "admin" };
exports.config = { environment: "production", debug: false };
