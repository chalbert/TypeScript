//// [tests/cases/compiler/scope/passing/provideStarReexportsRegistries.ts] ////

//// [otherModule.ts]
scope otherScope {
    class CustomEl extends HTMLElement {}
    const foo = 123;
    provide { foo };
    provide { CustomEl } to 'customElements';
}

//// [main.ts]
provide * from './otherModule';

scope consumer {
    consume { foo } from main;
    consume { CustomEl } from main of 'customElements';

    const n: number = foo;
    const el: CustomEl = CustomEl;
}


//// [otherModule.js]
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
scope;
otherScope;
{
    var CustomEl_1 = /** @class */ (function (_super) {
        __extends(CustomEl, _super);
        function CustomEl() {
            return _super !== null && _super.apply(this, arguments) || this;
        }
        return CustomEl;
    }(HTMLElement));
    var foo_1 = 123;
}
//// [main.js]
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
scope;
consumer;
{
    var n = foo;
    var el = CustomEl;
}
