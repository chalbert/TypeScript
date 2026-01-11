//// [tests/cases/compiler/scope/passing/simpleConsumeTest.ts] ////

//// [simpleConsumeTest.ts]
interface UserData {
    id: number;
    name: string;
}

scope source {
    const userData: UserData = { id: 1, name: "John" };
    provide { userData };
}

scope consumer {
    consume { userData } from source;
    
    // When we reference userData here, which symbol do we get?
    // It should be the ConsumeSpecifier symbol, which aliases to the ProvideSpecifier symbol
    const x = userData;
}


//// [simpleConsumeTest.js]
"use strict";
const userData = { id: 1, name: "John" };
const source = { name: "source", __provided_userData: userData, async consume(key) { switch (key) {
        case "userData": return this.__provided_userData;
        default: throw new Error("Unknown key '" + key + "'. Available keys: 'userData'");
    } } };
// When we reference userData here, which symbol do we get?
// It should be the ConsumeSpecifier symbol, which aliases to the ProvideSpecifier symbol
const x = userData;
const consumer = { name: "consumer", async consume(key) { throw new Error("No values provided in this scope"); } };
