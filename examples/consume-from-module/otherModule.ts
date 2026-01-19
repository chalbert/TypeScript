import { subModule } from './otherModule.b';

consume { version };

type vvvvvv = typeof version;
const foo = "1.0.0";
const bar = 42;

  
class B extends HTMLElement {
}

provide { foo };
provide { bar } to 'numbers';
provide { B } to 'customElements';

console.log('version provided from externalModule:', version);

console.log(subModule);
