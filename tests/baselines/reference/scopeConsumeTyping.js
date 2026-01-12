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
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var userData = { id: 1, name: "John", role: "admin" };
var config = { environment: "production", debug: false };
var version = "1.0.0";
var typedSource = { name: "typedSource", "__provided:default:userData": userData, "__provided:default:config": config, "__provided:default:version": version, consume: function (key, registry?) {
        return __awaiter(this, void 0, void 0, function () { var registryKey; return __generator(this, function (_a) {
            registryKey = registry !== null && registry !== void 0 ? registry : "default";
            switch (registryKey) {
                case "default": switch (key) {
                    case "userData": return [2 /*return*/, this["__provided:default:userData"]];
                    case "config": return [2 /*return*/, this["__provided:default:config"]];
                    case "version": return [2 /*return*/, this["__provided:default:version"]];
                    default: throw new Error("Unknown key '" + key + "' in registry 'default'. Available keys: 'userData', 'config', 'version'" + "");
                }
                default: throw new Error("Unknown registry '" + registryKey + "'. Available registries: 'default'");
            }
            return [2 /*return*/];
        }); });
    } };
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
