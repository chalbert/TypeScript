interface UserData {
    id: number;
    name: string;
    role: string;
}

class Foo {
  
}

// Define a value to provide
// const version = "1.0.0";

injector mainScope {
    const a = 'a value from mainScope';

    class A extends HTMLElement {
    }
    // Provide from a scoped module - this directly provides values from externalModule
    // without needing to consume them first
    provide { version } from module './externalModule';
    provide { A } to 'customElements';
    provide { a };
    provide * from './otherModule';
}

injector secondaryScope {
    // Consume from mainScope
    consume { a } from mainScope;
    consume { version } from mainScope;

    consume { A } from mainScope of 'customElements';
    
    consume { foo } from mainScope;
    consume { bar } from mainScope of 'numbers';
    consume { B } from mainScope of 'customElements';

    provide { a };
    
    // version should have the correct type (string)
    const msg: string = version;
}

injector tertiaryScope {
    // Consume from secondaryScope
    consume { a } from secondaryScope;
    consume { version } from mainScope;
}

// Test that the provided value can be consumed from mainScope
async function testConsume() {
    const v = await mainScope.consume("version");
    console.log(v); // Should be "1.0.0"

    const A = await secondaryScope.consume('A', 'customElements');
    const a = await secondaryScope.consume('a');
}

export {};
