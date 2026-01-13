interface UserData {
    id: number;
    name: string;
    role: string;
}

class Foo {
  
}

// Define a value to provide
// const version = "1.0.0";

scope mainScope {
    class A extends HTMLElement {
    }
    // Provide from a scoped module - this directly provides values from externalModule
    // without needing to consume them first
    provide { version } from module './externalModule';
    provide { A } in 'customElements';
}

scope secondaryScope {
    // Consume from mainScope
    consume { a } from mainScope;
    consume { version } from mainScope;

    provide { a };
    
    // version should have the correct type (string)
    const msg: string = version;
}

scope tertiaryScope {
    // Consume from secondaryScope
    consume { a } from secondaryScope;
    consume { version } from mainScope;
}

// Test that the provided value can be consumed from mainScope
async function testConsume() {
    const v = await mainScope.consume("version");
    console.log(v); // Should be "1.0.0"
}

export {};
