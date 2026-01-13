const foo = "1.0.0";
const bar = 42;
  
class B extends HTMLElement {
}

provide { foo };
provide { bar } in 'numbers';
provide { B } in 'customElements';
