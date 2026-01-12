interface UserData {
    id: number;
    name: string;
    role: string;
}

class Foo {
  
}

// Define a value to provide
const version = "1.0.0";

scope mainScope {
    // Provide a value to be consumed by other scopes
    provide { version };
}

scope secondaryScope {
    // Consume from mainScope
    consume { version } from mainScope;
    
    // version should have the correct type (string)
    const msg: string = version;
}

export {};
