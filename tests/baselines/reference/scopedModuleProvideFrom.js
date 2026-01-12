//// [tests/cases/compiler/scope/passing/scopedModuleProvideFrom.ts] ////

//// [providerModule.ts]
export const apiUrl = "https://api.example.com";
export const timeout = 5000;
export const debugMode = false;
export const maxRetries = 3;

//// [serverModule.ts]
export const logLevel = "info";
export const enableMetrics = true;
export const serverPort = 8080;

//// [consumer.ts]
// First scope: Test specific named imports from different modules
scope appConfig {
    // Import specific values from provider module
    provide { apiUrl, timeout, debugMode } from "./providerModule";
    
    // Local provide for comparison  
    const localValue = "app-local";
    provide { localValue };
}

// Second scope: Test namespace import from different module
scope serverConfig {
    // Import entire module as namespace
    provide * as serverModule from "./serverModule";
    
    // Import specific values from different module (different from first scope)
    provide { maxRetries } from "./providerModule";
    
    // Local provide
    const environment = "development";
    provide { environment };
}

// Test consuming the provided values from first scope (async)
async function testFirstScope() {
    const url = await appConfig.consume("apiUrl");         // Should be string
    const timeoutVal = await appConfig.consume("timeout"); // Should be number  
    const debug = await appConfig.consume("debugMode");    // Should be boolean
    const appLocal = await appConfig.consume("localValue"); // Should be string
}

// Test consuming the provided values from second scope (async)
async function testSecondScope() {
    const server = await serverConfig.consume("serverModule"); // Should be the module namespace
    const retries = await serverConfig.consume("maxRetries");  // Should be number
    const env = await serverConfig.consume("environment");     // Should be string
}

export { appConfig, serverConfig };

//// [providerModule.js]
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.maxRetries = exports.debugMode = exports.timeout = exports.apiUrl = void 0;
exports.apiUrl = "https://api.example.com";
exports.timeout = 5000;
exports.debugMode = false;
exports.maxRetries = 3;
//// [serverModule.js]
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.serverPort = exports.enableMetrics = exports.logLevel = void 0;
exports.logLevel = "info";
exports.enableMetrics = true;
exports.serverPort = 8080;
//// [consumer.js]
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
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
Object.defineProperty(exports, "__esModule", { value: true });
exports.serverConfig = exports.appConfig = void 0;
var __import0 = __importStar(require("./providerModule"));
// Local provide for comparison  
var localValue = "app-local";
var appConfig = { name: "appConfig", "__provided:default:apiUrl": __import0.apiUrl, "__provided:default:timeout": __import0.timeout, "__provided:default:debugMode": __import0.debugMode, "__provided:default:localValue": localValue, consume: function (key, registry?) {
        return __awaiter(this, void 0, void 0, function () { var registryKey; return __generator(this, function (_a) {
            registryKey = registry !== null && registry !== void 0 ? registry : "default";
            switch (registryKey) {
                case "default": switch (key) {
                    case "apiUrl": return [2 /*return*/, this["__provided:default:apiUrl"]];
                    case "timeout": return [2 /*return*/, this["__provided:default:timeout"]];
                    case "debugMode": return [2 /*return*/, this["__provided:default:debugMode"]];
                    case "localValue": return [2 /*return*/, this["__provided:default:localValue"]];
                    default: throw new Error("Unknown key '" + key + "' in registry 'default'. Available keys: 'apiUrl', 'timeout', 'debugMode', 'localValue'" + "");
                }
                default: throw new Error("Unknown registry '" + registryKey + "'. Available registries: 'default'");
            }
            return [2 /*return*/];
        }); });
    } };
exports.appConfig = appConfig;
var __import0 = __importStar(require("./serverModule"));
var __import1 = __importStar(require("./providerModule"));
// Local provide
var environment = "development";
var serverConfig = { name: "serverConfig", "__provided:default:serverModule": __import0, "__provided:default:maxRetries": __import1.maxRetries, "__provided:default:environment": environment, consume: function (key, registry?) {
        return __awaiter(this, void 0, void 0, function () { var registryKey; return __generator(this, function (_a) {
            registryKey = registry !== null && registry !== void 0 ? registry : "default";
            switch (registryKey) {
                case "default": switch (key) {
                    case "serverModule": return [2 /*return*/, this["__provided:default:serverModule"]];
                    case "maxRetries": return [2 /*return*/, this["__provided:default:maxRetries"]];
                    case "environment": return [2 /*return*/, this["__provided:default:environment"]];
                    default: throw new Error("Unknown key '" + key + "' in registry 'default'. Available keys: 'serverModule', 'maxRetries', 'environment'" + "");
                }
                default: throw new Error("Unknown registry '" + registryKey + "'. Available registries: 'default'");
            }
            return [2 /*return*/];
        }); });
    } };
exports.serverConfig = serverConfig;
// Test consuming the provided values from first scope (async)
function testFirstScope() {
    return __awaiter(this, void 0, void 0, function () {
        var url, timeoutVal, debug, appLocal;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, appConfig.consume("apiUrl")];
                case 1:
                    url = _a.sent();
                    return [4 /*yield*/, appConfig.consume("timeout")];
                case 2:
                    timeoutVal = _a.sent();
                    return [4 /*yield*/, appConfig.consume("debugMode")];
                case 3:
                    debug = _a.sent();
                    return [4 /*yield*/, appConfig.consume("localValue")];
                case 4:
                    appLocal = _a.sent();
                    return [2 /*return*/];
            }
        });
    });
}
// Test consuming the provided values from second scope (async)
function testSecondScope() {
    return __awaiter(this, void 0, void 0, function () {
        var server, retries, env;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, serverConfig.consume("serverModule")];
                case 1:
                    server = _a.sent();
                    return [4 /*yield*/, serverConfig.consume("maxRetries")];
                case 2:
                    retries = _a.sent();
                    return [4 /*yield*/, serverConfig.consume("environment")];
                case 3:
                    env = _a.sent();
                    return [2 /*return*/];
            }
        });
    });
}
