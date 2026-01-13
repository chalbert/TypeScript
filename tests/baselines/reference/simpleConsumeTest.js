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
scope;
source;
{
    const userData = { id: 1, name: "John" };
}
scope;
consumer;
{
    // When we reference userData here, which symbol do we get?
    // It should be the ConsumeSpecifier symbol, which aliases to the ProvideSpecifier symbol
    const x = userData;
}
