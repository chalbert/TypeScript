//// [tests/cases/compiler/scope/passing/debugConsumerSpecifier.ts] ////

//// [debugConsumerSpecifier.ts]
// Simple test case to debug ConsumerSpecifier binding

interface UserData {
    id: number;
    name: string;
}

scope typedSource {
    const userData: UserData = { id: 1, name: "John" };
    provide { userData };
}

scope typedConsumer {
    // Debug: What happens when we consume from typedSource?
    consume { userData } from typedSource;
    
    // Use the consumed data to trigger alias resolution
    const userId = userData.id;
    const userName = userData.name;
}


//// [debugConsumerSpecifier.js]
"use strict";
// Simple test case to debug ConsumerSpecifier binding
scope;
typedSource;
{
    const userData = { id: 1, name: "John" };
}
scope;
typedConsumer;
{
    // Use the consumed data to trigger alias resolution
    const userId = userData.id;
    const userName = userData.name;
}
