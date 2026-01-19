/*
 * Supposing a component, only its main file, or even its index, would be provided on the injector
 * But other files need to be able to consume from the injector as well, even if they are
 * imported from main component file and not directly from the injector module.
 * This means imported modules must have a way to propagate
 * option 1 - simple import propagate the injector context
 * option 2 - explicitly declare the propagation when importing
 * import SubComponent from './subComponent' with { injector: true }
 * 
 * Now, let's imagine that we import a lib. This is not an injection, we do not expect this lib to be 
 * imported by other part of the stack we we want to specific lib. But this lib might want to 
 * consume from the injector as well.
 * 
 * But it would be that a module using consume would create a new instance for each provider context. That would be huge change, but
 * would it be a problem? Module wouls be singleton per provider context, an in some ways would create an isolation that might be 
 * useful. But it would have a big impact on performance and memory usage. Would only component with 'consume' be affected? Kinda makes
 * sense.
 * 
 * The alternative would be to have mutable variable for the consumable values. First time the module is imported, the consumable module 
 * runs its code with the current provider context. But if the same module is imported again with a different provider context, 
 * the consumable values are updated but the module is not re-executed. This does not sounds ok.
 * 
 * Could maybe support multiple ways, using consume attributes, or during the provide.
 */

consume { ComponentA };

export const subModule = 'I am a sub module';


console.log('ComponentA from otherModule.b.ts:', ComponentA);
