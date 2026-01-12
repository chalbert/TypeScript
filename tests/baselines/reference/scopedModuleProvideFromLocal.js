//// [tests/cases/compiler/scope/passing/scopedModuleProvideFromLocal.ts] ////

//// [scopedModuleProvideFromLocal.ts]
// Test provide from functionality with local values (to avoid module resolution issues)
scope myScope {
    // Simulating imported values with local variables
    const importedApiUrl = "https://api.example.com";
    const importedTimeout = 5000;
    
    // Local provides
    provide { importedApiUrl as apiUrl, importedTimeout as timeout };
    
    const localValue = "local";
    provide { localValue };
}

// Test consuming the provided values (async)
async function testConsume() {
    const url = await myScope.consume("apiUrl");      // Should work
    const timeoutVal = await myScope.consume("timeout");  // Should work
    const local = await myScope.consume("localValue");   // Should work
}

export { myScope };

//// [scopedModuleProvideFromLocal.js]
"use strict";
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
exports.myScope = void 0;
// Simulating imported values with local variables
var importedApiUrl = "https://api.example.com";
var importedTimeout = 5000;
var localValue = "local";
var myScope = { name: "myScope", "__provided:default:apiUrl": importedApiUrl, "__provided:default:timeout": importedTimeout, "__provided:default:localValue": localValue, consume: function (key, registry?) {
        return __awaiter(this, void 0, void 0, function () { var registryKey; return __generator(this, function (_a) {
            registryKey = registry !== null && registry !== void 0 ? registry : "default";
            switch (registryKey) {
                case "default": switch (key) {
                    case "apiUrl": return [2 /*return*/, this["__provided:default:apiUrl"]];
                    case "timeout": return [2 /*return*/, this["__provided:default:timeout"]];
                    case "localValue": return [2 /*return*/, this["__provided:default:localValue"]];
                    default: throw new Error("Unknown key '" + key + "' in registry 'default'. Available keys: 'apiUrl', 'timeout', 'localValue'" + "");
                }
                default: throw new Error("Unknown registry '" + registryKey + "'. Available registries: 'default'");
            }
            return [2 /*return*/];
        }); });
    } };
exports.myScope = myScope;
// Test consuming the provided values (async)
function testConsume() {
    return __awaiter(this, void 0, void 0, function () {
        var url, timeoutVal, local;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, myScope.consume("apiUrl")];
                case 1:
                    url = _a.sent();
                    return [4 /*yield*/, myScope.consume("timeout")];
                case 2:
                    timeoutVal = _a.sent();
                    return [4 /*yield*/, myScope.consume("localValue")];
                case 3:
                    local = _a.sent();
                    return [2 /*return*/];
            }
        });
    });
}
