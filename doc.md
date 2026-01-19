# Custom registry support

provide/consume keywords
injector
map syntax for imports

- scoped custom element aware of the available types
- not linked to shadow-dom as it would limit usage quite a bit. Every component would need to be wrapped, and view would all be shadow offuscated
- dependency injection for the web
- should allow swapping dependencies during runtime
- compatiblity of version of providers.
- context
- propagation through standard module?
- loading behavior in non-compiled apps

Question of dependencies management/loading.

Challenges Lea Verou raises:

No built-in way for dependencies to be loaded. Depends on either a compiler, or an importmap as a module specifier does not means anything to a browser; it only accept urls.

What actual could be there multiple times.

lodash
react
redux
date-fns
ia-react-core

All of those a specific lib. it would not make sense to have multiple implementation. their name implies their location. it's the different between saying ia-react-core's PrimaryButton and PrimaryButton simply which does not specify version.

https://lea.verou.me/blog/2026/web-deps/

## Things that are not possible with imports+importmap

1. Scoped Web Component typing?
2. Importmap are location base. scopes are a list of urls, not based on consumer
3. Same module can have different injected module depending on consumer's injector

Types of app

1. Standard SPA, single build source, no compilation

Module script tag loads initial module.
Without backend integration, there would have to be a waterfall of calls.
If its a 'consume' method call that bootstraps the app, either:
- either the scope declaration preloaded the full app. This cannot really be a solution, right? What if 2 scopes and only one is conditionally used?
- Then the 'consume' call start the call. The scope can do every call inside it in parallel, if in the imported module, there would normally be a large quantity of exposed module and it would requires fetching all of them, to know what module are even available. Waiting to know which module requires what.
- In additional or replacement or a 'consume' method, we might want a declarative, parsable alternative to allow the earliest pre-fetch possible.

```
boostrap provider App {}
consume provider App {}
```

With declarative, module-as-service can send Early Hint for the whole initial tree (would be inreresting to compare perf with compiled version). 

For subsequent pages

- passive: request to page -> earlyhints -> first module.
In the absence of early hints, could use some early headers + js to insert preload links, or maybe a parallel HEAD request +js.
- aggressive: speculative rules identify likely pages -> request to preload -> earlyhints -> first module.


2. Standard SPA, distributed in multiple hosts as micro front-end

3. Hybrid App, single build source

4. Hybrid App, distributed in multiple hosts as micro front-end



Note. What about modules-as-service? Not really add new things Remix/Next.js cannot do, but could standardize the syntax so it could interoperate, or be implemented custom.


Provider vs injector
Currently, HTMLProvider is an extended CustomRegistry that is specific to HTML.
Could HTMLProvider -> HTMLRegistry
injector -> provider. consumable/provider module.

NEED TO FIND SOME KILLER USE CASEs.
- Scoped custom element typing
- Better than import as it validates types of implementations for compatibility.
- Same module loaded with different provider. USE CASE!!
  - Theme
  - Custom element Constructor
  - Context outside of component?
- Runtime variant selection: A/B testing
- Theming
- Imcompatible lib used as dep of the same component. same version of calendar in team a & b, but use a different formatting lib version;
  Cross-Cutting Concerns (Logging, Analytics, Auth): provide those implementation deeply. Context for does not need to be tied to a DOM/React tree. Again, same module could send to different logging depending on consumer.
- Feature flag: old/new implementation swapping. Is it really better than dynamic import? Could be done with import map? But then it's everywhere. importmap would be easy for switching a component that is imported from a single file. But to enable a new component deeply, but targeter to a single page, might be a challenge. Might be even better with module-as-a service to easily send a diffent injector.

  ----------------------
