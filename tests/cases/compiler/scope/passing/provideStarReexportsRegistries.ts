// @Filename: otherModule.ts
scope otherScope {
    class CustomEl extends HTMLElement {}
    const foo = 123;
    provide { foo };
    provide { CustomEl } in 'customElements';
}

// @Filename: main.ts
provide * from './otherModule';

scope consumer {
    consume { foo } from main;
    consume { CustomEl } from main in 'customElements';

    const n: number = foo;
    const el: CustomEl = CustomEl;
}
