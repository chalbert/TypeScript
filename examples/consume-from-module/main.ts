interface UserData {
    id: number;
    name: string;
    role: string;
}

class Foo {
  
}

// Define a value to provide
// const version = "1.0.0";

// Let's say this is Core lib
injector mainScope {
    const a = 'a value from mainScope';

    class A extends HTMLElement {
    }
    // Provide from external module
    provide { version } from './externalModule';
    provide { A } to 'customElements';
    provide { a };

    // In this example, other module would be part of this lib, so it should be correctly typed.
    provide * from './otherModule';
}

// This could be the teams's lib injector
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

    // a bit like peer dependency, the local injector would be different from the one used in the app, 
    // and would  exclude dependency that would be provided by the app. It would still provide
    // those that are 
    // provide * from mainScope;
}

// This could be the final App injector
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
