// @target: esnext
// @module: es2022
// @strict: true
// @noTypesAndSymbols: true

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
