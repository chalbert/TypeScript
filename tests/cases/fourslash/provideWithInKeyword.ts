/// <reference path='fourslash.ts'/>

////scope testScope {
////    class Element {}
////    provide { Element } to 'customElements';/**/
////}

goTo.marker();
verify.currentLineContentIs("    provide { Element } to 'customElements';");
