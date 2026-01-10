// @target: esnext
// @module: es2022
// @strict: true
// @noTypesAndSymbols: true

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
