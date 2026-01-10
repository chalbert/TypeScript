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
    
    provide { userData as userData2, config, version };
}

scope typedConsumer {
    consume { config } from typedSource;
}

console.log(typedSource.name === 'typedSource');

async function test() {
    const userData = await typedSource.consume('userData');
    const userData2 = await typedSource.consume('userData2');
    const config = await typedSource.consume('config');
    const version = await typedSource.consume('version');
    const foo = await typedSource.consume('unknown');

    // Verify types are correct
    const userName = userData.name;  // Should work
    const userId = userData.id;       // Should work
    const env = config.environment;   // Should work
    const isDebug = config.debug;    // Should work
    const ver = version;              // Should work
}

const foo = 'test';

// export { foo };

provide { foo };

// const userData: UserData = { id: 1, name: "John", role: "admin" };
// const config: Config = { environment: "production", debug: false };
// const version = "1.0.0";

// provide { userData, config, version };

// scope typedConsumer {
//     // This should have correct type inference
//     consume { userData, config } from typedSource;
    
//     // Test that the consumed variables have correct types
//     const userName = userData.name;       // should be string
//     const userId = userData.id;           // should be number
//     const env = config.environment;       // should be string
//     const isDebug = config.debug;         // should be boolean
    
//     // Test method calls work with proper typing
//     const upperName = userData.name.toUpperCase();  // should work - string method
//     const configKeys = Object.keys(config);         // should work - object method
    
//     provide { userName, userId, env, isDebug, upperName, configKeys };
// }


//// [typedScopeConsume.js]
const userData = { id: 1, name: "John", role: "admin" };
const config = { environment: "production", debug: false };
const version = "1.0.0";
const typedSource = { name: "typedSource", __provided_userData2: userData, __provided_config: config, __provided_version: version, async consume(key) { switch (key) {
        case "userData2": return this.__provided_userData2;
        case "config": return this.__provided_config;
        case "version": return this.__provided_version;
        default: throw new Error("Unknown key '" + key + "'. Available keys: 'userData2', 'config', 'version'");
    } } };
const typedConsumer = { name: "typedConsumer", async consume(key) { throw new Error("No values provided in this scope"); } };
console.log(typedSource.name === 'typedSource');
async function test() {
    const userData = await typedSource.consume('userData');
    const userData2 = await typedSource.consume('userData2');
    const config = await typedSource.consume('config');
    const version = await typedSource.consume('version');
    const foo = await typedSource.consume('unknown');
    // Verify types are correct
    const userName = userData.name; // Should work
    const userId = userData.id; // Should work
    const env = config.environment; // Should work
    const isDebug = config.debug; // Should work
    const ver = version; // Should work
}
const foo = 'test';
export {};
// const userData: UserData = { id: 1, name: "John", role: "admin" };
// const config: Config = { environment: "production", debug: false };
// const version = "1.0.0";
// provide { userData, config, version };
// scope typedConsumer {
//     // This should have correct type inference
//     consume { userData, config } from typedSource;
//     // Test that the consumed variables have correct types
//     const userName = userData.name;       // should be string
//     const userId = userData.id;           // should be number
//     const env = config.environment;       // should be string
//     const isDebug = config.debug;         // should be boolean
//     // Test method calls work with proper typing
//     const upperName = userData.name.toUpperCase();  // should work - string method
//     const configKeys = Object.keys(config);         // should work - object method
//     provide { userName, userId, env, isDebug, upperName, configKeys };
// }
