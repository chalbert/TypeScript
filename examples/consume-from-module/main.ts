interface UserData {
    id: number;
    name: string;
    role: string;
}

class Foo {
  
}

scope mainScope {
    // Consume from external module - gets the provides from externalScope
    consume { version } from module './externalModule';
}

scope secondaryScope {
    // Consume from mainScope
    consume { version } from mainScope;
    
    // version should have the correct type (string)
    const msg: string = version;
}

export {};
