/// <reference path='fourslash.ts'/>

////scope testScope {
////    class Element {}
////    provide { Element } in 'customElements';/**/
////}

goTo.marker();
verify.currentLineContentIs("    provide { Element } in 'customElements';");
