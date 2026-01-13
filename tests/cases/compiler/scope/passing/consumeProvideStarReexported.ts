// @Filename: otherModule.ts
scope otherModule {
    export const foo = 123;
    class A {}
    provide { foo };
    provide { A } in 'customElements';
}

// @Filename: main.ts
provide * from './otherModule';

// @Filename: consumer.ts
scope consumerScope {
    consume { foo } from main;
    consume { A } from main in 'customElements';

    const n: number = foo;
    const C = A;
}
