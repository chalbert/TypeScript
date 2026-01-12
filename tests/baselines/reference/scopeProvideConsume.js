//// [tests/cases/compiler/scope/passing/scopeProvideConsume.ts] ////

//// [scopeProvideConsume.ts]
// Test comprehensive provide and consume functionality

scope dataScope {
    const message = "Hello TypeScript";
    const count = 100;
    const isActive = true;
    const items = [1, 2, 3];
    
    provide { message, count, isActive, items };
}

// Test consuming different types (async)
async function testConsume() {
    const text = await dataScope.consume('message');
    const num = await dataScope.consume('count');  
    const flag = await dataScope.consume('isActive');
    const list = await dataScope.consume('items');
    
    console.log('All values consumed successfully');
    
    // Test that scope name still works
    console.log('Scope name:', dataScope.name);
}

testConsume();

// Test error for unknown key
scope emptyScope {
    // No provides
}

async function testError() {
    try {
        await emptyScope.consume('anything');
    } catch (e) {
        console.log('Expected error:', e.message);
    }
}

testError();

export {};

//// [scopeProvideConsume.js]
"use strict";
// Test comprehensive provide and consume functionality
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
var message = "Hello TypeScript";
var count = 100;
var isActive = true;
var items = [1, 2, 3];
var dataScope = { name: "dataScope", "__provided:default:message": message, "__provided:default:count": count, "__provided:default:isActive": isActive, "__provided:default:items": items, consume: function (key, registry?) {
        return __awaiter(this, void 0, void 0, function () { var registryKey; return __generator(this, function (_a) {
            registryKey = registry !== null && registry !== void 0 ? registry : "default";
            switch (registryKey) {
                case "default": switch (key) {
                    case "message": return [2 /*return*/, this["__provided:default:message"]];
                    case "count": return [2 /*return*/, this["__provided:default:count"]];
                    case "isActive": return [2 /*return*/, this["__provided:default:isActive"]];
                    case "items": return [2 /*return*/, this["__provided:default:items"]];
                    default: throw new Error("Unknown key '" + key + "' in registry 'default'. Available keys: 'message', 'count', 'isActive', 'items'" + "");
                }
                default: throw new Error("Unknown registry '" + registryKey + "'. Available registries: 'default'");
            }
            return [2 /*return*/];
        }); });
    } };
// Test consuming different types (async)
function testConsume() {
    return __awaiter(this, void 0, void 0, function () {
        var text, num, flag, list;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, dataScope.consume('message')];
                case 1:
                    text = _a.sent();
                    return [4 /*yield*/, dataScope.consume('count')];
                case 2:
                    num = _a.sent();
                    return [4 /*yield*/, dataScope.consume('isActive')];
                case 3:
                    flag = _a.sent();
                    return [4 /*yield*/, dataScope.consume('items')];
                case 4:
                    list = _a.sent();
                    console.log('All values consumed successfully');
                    // Test that scope name still works
                    console.log('Scope name:', dataScope.name);
                    return [2 /*return*/];
            }
        });
    });
}
testConsume();
var emptyScope = { name: "emptyScope", consume: function (key, registry?) {
        return __awaiter(this, void 0, void 0, function () { var registryKey; return __generator(this, function (_a) {
            registryKey = registry !== null && registry !== void 0 ? registry : "default";
            switch (registryKey) {
                case "default": switch (key) {
                    default: throw new Error("No values provided in registry 'default'");
                }
                default: throw new Error("Unknown registry '" + registryKey + "'. Available registries: 'default'");
            }
            return [2 /*return*/];
        }); });
    } };
function testError() {
    return __awaiter(this, void 0, void 0, function () {
        var e_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, emptyScope.consume('anything')];
                case 1:
                    _a.sent();
                    return [3 /*break*/, 3];
                case 2:
                    e_1 = _a.sent();
                    console.log('Expected error:', e_1.message);
                    return [3 /*break*/, 3];
                case 3: return [2 /*return*/];
            }
        });
    });
}
testError();
