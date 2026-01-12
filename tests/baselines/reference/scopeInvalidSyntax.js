//// [tests/cases/compiler/scope/passing/scopeInvalidSyntax.ts] ////

//// [scopeInvalidSyntax.ts]
// Test invalid scope syntax cases

// Case 1: Missing name (anonymous scope) - should error
scope {
    let x = 42;
}

// Case 2: Malformed curly brackets - missing opening brace
scope app
    let y = 24;
}

// Case 3: Malformed curly brackets - missing closing brace
scope data {
    let z = 13;

// Case 4: Empty scope name
scope {
}

export {};

// Case 5: Invalid characters in scope name
scope 123invalid {
    let w = 1;
}

//// [scopeInvalidSyntax.js]
// Test invalid scope syntax cases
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
var x = 42;
var  = { name: "", consume: function (key, registry?) {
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
var y = 24;
var app = { name: "app", consume: function (key, registry?) {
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
var z = 13;
(function () {
    var  = { name: "", consume: function (key, registry?) {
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
})();
export {};
(function () {
    123;
    invalid;
    {
        var w = 1;
    }
    var  = { name: "", consume: function (key, registry?) {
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
})();
var data = { name: "data", consume: function (key, registry?) {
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
