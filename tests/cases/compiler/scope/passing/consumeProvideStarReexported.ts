// @Filename: otherModule.ts
scope otherModule {
    export const foo = 123;
    class A {}
    provide { foo };
    provide { A } to 'customElements';
}

// @Filename: main.ts
provide * from './otherModule';

// @Filename: consumer.ts
scope consumerScope {
    consume { foo } from main;
    consume { A } from main of 'customElements';

    const n: number = foo;
    const C = A;
}
