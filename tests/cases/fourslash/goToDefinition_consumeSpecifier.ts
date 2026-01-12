/// <reference path='fourslash.ts'/>

// @Filename: /module.ts
////const /*version_def*/version = "1.0.0";
////provide { version };

// @Filename: /consumer.ts
////import { value } from "./module";
////scope testScope {
////    consume { /*version_use*/version } from module "./module";
////}

verify.baselineGoToDefinition("version_use");
