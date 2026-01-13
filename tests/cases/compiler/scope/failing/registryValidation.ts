// @target: esnext
// @module: es2022
// @strict: true

scope sourceScope {
    consume { foo }; // error: foo is only provided in registry "alpha"
    const foo = 1;
    const bar = 2;
    provide { foo } to 'alpha';
    provide { bar };
}

scope consumerScope {
    consume { foo } from sourceScope of 'beta'; // error: registry "beta" is unknown on sourceScope
    consume { bar } from sourceScope of 'alpha'; // error: bar is not provided in registry "alpha"
}
