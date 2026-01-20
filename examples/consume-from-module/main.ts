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
    provide { ComponentA } from './componentA';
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

    provide { foo } from mainScope;
    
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

/**
 * How does a intermediate defines a requirement to its injector. "I need X from my parent injector". 
 * Providing it would either trigger and built-time error, or use a default value.
 * Option1: simplify possible to redeclare provides from descendent injectors, thus overriding them.
 * By doing so, Typescript would be able to check that the provided value is compatible 
 * with the overridden one.
 * Maybe it would even be possible to provide from an interface-only repo, abstract keyword?
 * // This one would force redeclaring the provide in the parent injector, while enforcing specific types
 * // This would allow to deliver libraries totally abstracted from providers
 * provide * from abstract 'frontier';
 */

// Test that the provided value can be consumed from mainScope
async function testConsume() {
    const v = await mainScope.consume("version");
    console.log(v); // Should be "1.0.0"

    const A = await secondaryScope.consume('A', 'customElements');
    const a = await secondaryScope.consume('a');
}

export {};
provide { nonExistent } from mainScope;
