// @strict: true
// Test: provide with 'in' keyword for custom registry

scope testScope {
    class CustomElement {}
    provide { CustomElement } to 'customElements';
}

scope anotherScope {
    provide { item } from './module' to 'registry';
}
