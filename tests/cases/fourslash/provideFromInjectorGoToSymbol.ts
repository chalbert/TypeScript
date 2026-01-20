/// <reference path='fourslash.ts'/>

// @Filename: /a.ts
////export const /*fooDef*/foo = 1;

// @Filename: /b.ts
////import { foo } from './a';
////injector mainScope {
////    /*p1*/provide { foo };
////}
////injector secondaryScope {
////    /*p2*/provide { /*use*/foo } from mainScope;
////}

verify.baselineGoToDefinition("use");
