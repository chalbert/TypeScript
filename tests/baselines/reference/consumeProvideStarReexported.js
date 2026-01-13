//// [tests/cases/compiler/scope/passing/consumeProvideStarReexported.ts] ////

//// [otherModule.ts]
scope otherModule {
    export const foo = 123;
    class A {}
    provide { foo };
    provide { A } to 'customElements';
}

//// [main.ts]
provide * from './otherModule';

//// [consumer.ts]
scope consumerScope {
    consume { foo } from main;
    consume { A } from main of 'customElements';

    const n: number = foo;
    const C = A;
}


//// [otherModule.js]
scope;
otherModule;
{
    export var foo_1 = 123;
    var A_1 = /** @class */ (function () {
        function A() {
        }
        return A;
    }());
}
//// [main.js]
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//// [consumer.js]
scope;
consumerScope;
{
    var n = foo;
    var C = A;
}
