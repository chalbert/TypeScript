//// [tests/cases/compiler/scope/failing/registryValidation.ts] ////

//// [registryValidation.ts]
scope sourceScope {
    consume { foo }; // error: foo is only provided in registry "alpha"
    const foo = 1;
    const bar = 2;
    provide { foo } in 'alpha';
    provide { bar };
}

scope consumerScope {
    consume { foo } from sourceScope in 'beta'; // error: registry "beta" is unknown on sourceScope
    consume { bar } from sourceScope in 'alpha'; // error: bar is not provided in registry "alpha"
}


//// [registryValidation.js]
"use strict";
const foo = 1;
const bar = 2;
const sourceScope = { name: "sourceScope", "__provided:default:bar": bar, "__provided:alpha:foo": foo, async consume(key, registry?) { const registryKey = registry ?? "default"; switch (registryKey) {
        case "default": switch (key) {
            case "bar": return this["__provided:default:bar"];
            default: throw new Error("Unknown key '" + key + "' in registry 'default'. Available keys: 'bar'" + "");
        }
        case "alpha": switch (key) {
            case "foo": return this["__provided:alpha:foo"];
            default: throw new Error("Unknown key '" + key + "' in registry 'alpha'. Available keys: 'foo'" + "");
        }
        default: throw new Error("Unknown registry '" + registryKey + "'. Available registries: 'default', 'alpha'");
    } } };
const consumerScope = { name: "consumerScope", async consume(key, registry?) { const registryKey = registry ?? "default"; switch (registryKey) {
        case "default": switch (key) {
            default: throw new Error("No values provided in registry 'default'");
        }
        default: throw new Error("Unknown registry '" + registryKey + "'. Available registries: 'default'");
    } } };
