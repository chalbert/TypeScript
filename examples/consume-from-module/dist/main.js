const mainScope = { name: "mainScope", async consume(key, registry?) { const registryKey = registry ?? "default"; switch (registryKey) {
        case "default": switch (key) {
            default: throw new Error("No values provided in registry 'default'");
        }
        default: throw new Error("Unknown registry '" + registryKey + "'. Available registries: 'default'");
    } } };
export {};
