# Changelog

## [7.41.0](https://github.com/mctlhq/mctl-web/compare/7.40.0...7.41.0) (2026-12-24)


### Features

* **ui:** switch the site icons to ink ([b8ee85c](https://github.com/mctlhq/mctl-web/commit/b8ee85c8f48b7b671fcccff46cfc08bf6c974f4d))
* **ui:** switch the site icons to ink ([2435c0b](https://github.com/mctlhq/mctl-web/commit/2435c0b0a5c70f073f2c0fa3da7599e5654c449b))


### Documentation

* **ui:** say why the icon sets its own ink ([2c73c75](https://github.com/mctlhq/mctl-web/commit/2c73c750ccef9c9c8209d8c1a9506f425c6c4548))

## [7.40.0](https://github.com/mctlhq/mctl-web/compare/7.39.1...7.40.0) (2026-12-23)


### Features

* **ui:** drop the orange accent and keep every page dark ([d43af8a](https://github.com/mctlhq/mctl-web/commit/d43af8ad73c783d39d7cfdf33e9039f46f9b52ee))
* **ui:** move to mctl-design 0.28.0 ([68cd43b](https://github.com/mctlhq/mctl-web/commit/68cd43b3e9f11365aa334f64d03362a43eba2185))


### Bug Fixes

* **deps:** move domutils to 4.1 and undici to a patched release ([1201e0c](https://github.com/mctlhq/mctl-web/commit/1201e0caf1a597114c9a0af3472d78663e01f340))
* **markdown:** encode a backslash in link destinations ([724da76](https://github.com/mctlhq/mctl-web/commit/724da76722076ed4f1e4886bee70f2e13b7bf642))
* **site:** no inline styles in the served HTML, escape ampersands in Markdown ([76778a1](https://github.com/mctlhq/mctl-web/commit/76778a1bc44d0ed07705b1587f859da20eaee8ff))
* **site:** no inline styles in the served HTML, escape ampersands in Markdown ([a834053](https://github.com/mctlhq/mctl-web/commit/a8340533ea0fa33f62d6dd571f9e8e29d3be11a7))
* **ui:** keep every page dark and drop the orange accent ([7e42eb9](https://github.com/mctlhq/mctl-web/commit/7e42eb9c5ff77da2164992ad483e5342b53e5065))
* **ui:** keep the header in view over the app list on wide screens ([619f831](https://github.com/mctlhq/mctl-web/commit/619f8313b72dc8d65553f5afba6464e0f73ff4c2))


### Documentation

* record the ink accent, give --color-accent a neutral fallback ([6a29323](https://github.com/mctlhq/mctl-web/commit/6a29323f7099df924c33e48e109cf33f3e2c9319))
* the accent is the ink color, not terracotta ([ec2f28f](https://github.com/mctlhq/mctl-web/commit/ec2f28f212fd889d4245a0a219b9d5f1806695cf))

## [7.39.1](https://github.com/mctlhq/mctl-web/compare/7.39.0...7.39.1) (2026-12-23)


### Bug Fixes

* **web:** link directly to canonical Alice pages ([134bf1d](https://github.com/mctlhq/mctl-web/commit/134bf1d659c643e7a709f6a7b0ab72950593f32a))
* **web:** link to the canonical English Alice pages ([7e7a37e](https://github.com/mctlhq/mctl-web/commit/7e7a37e955a5f14ea4c4f125820b6ec5bbaf4d00))

## [7.39.0](https://github.com/mctlhq/mctl-web/compare/7.38.0...7.39.0) (2026-12-22)


### Features

* **web:** serve Markdown copies of the pages for AI agents ([144167f](https://github.com/mctlhq/mctl-web/commit/144167f320ab8d9fb090ab03319614185f8af58c))


### Bug Fixes

* **web:** allow only plain custom properties in inline style ([7674379](https://github.com/mctlhq/mctl-web/commit/76743791713d5ed58319056b87449849a1b68275))
* **web:** check prose for raw HTML by converting without code ([d3be715](https://github.com/mctlhq/mctl-web/commit/d3be715a314118df273afe36409cb9711c094d82))
* **web:** CSS-hidden content, masked fields, split values ([0674031](https://github.com/mctlhq/mctl-web/commit/0674031d97029b3c41498e29639d74136c518193))
* **web:** decode CSS escapes before checking inline style for hiding ([d0df417](https://github.com/mctlhq/mctl-web/commit/d0df417feebeff368995159cfcc61f993c2da238))
* **web:** fail the build on inline styling instead of interpreting CSS ([ca48e04](https://github.com/mctlhq/mctl-web/commit/ca48e04561e6b2fd2f8d304f913f6d950242f44a))
* **web:** harden Markdown negotiation and conversion ([40c6398](https://github.com/mctlhq/mctl-web/commit/40c63986f09dbb6964526de51c2acdc98631c28e))
* **web:** hidden ancestors, hidden type case, spacing inside code ([f1c1731](https://github.com/mctlhq/mctl-web/commit/f1c17315a442bfcfb7f96c64bd69bc3e10da8798))
* **web:** ignore language-tagged code fences in the raw-HTML check ([7211871](https://github.com/mctlhq/mctl-web/commit/7211871644ea442c27f6d4c714ec1f11faf3e124))
* **web:** keep code blank lines, hidden main and summary links ([f66d957](https://github.com/mctlhq/mctl-web/commit/f66d957d0e2e135291ab9771137ae9df6dd20c1d))
* **web:** keep page text as written; ignore CSS comments when hiding ([d95763c](https://github.com/mctlhq/mctl-web/commit/d95763c6994100320d4154a841265e240abe1bb9))
* **web:** quoted Accept values, link destinations, nested lists ([331e260](https://github.com/mctlhq/mctl-web/commit/331e260646d022daec39a8055e458089da95be61))

## [7.38.0](https://github.com/mctlhq/mctl-web/compare/7.37.0...7.38.0) (2026-12-21)


### Features

* **web:** use the shared document template on the privacy page ([eafb000](https://github.com/mctlhq/mctl-web/commit/eafb000bb90368d4453d4f1bf1b1cb09660dce4f))
* **web:** use the shared document template on the privacy page ([f60c4af](https://github.com/mctlhq/mctl-web/commit/f60c4af8b1febcf0b96527782bfd779aecf5b9bc))

## [7.37.0](https://github.com/mctlhq/mctl-web/compare/7.36.0...7.37.0) (2026-12-19)


### Features

* **web:** use the shared button from ui.mctl.ai 0.26.0 ([e08aee4](https://github.com/mctlhq/mctl-web/commit/e08aee40fee7490bf0a9c5e164b3ae60a3092a03))
* **web:** use the shared button from ui.mctl.ai 0.26.0 ([e156a55](https://github.com/mctlhq/mctl-web/commit/e156a55ea202801b1a6f080fae3dfda6bc536669))

## [7.36.0](https://github.com/mctlhq/mctl-web/compare/7.35.2...7.36.0) (2026-12-19)


### Features

* **web:** take the header and fonts from ui.mctl.ai ([abc430e](https://github.com/mctlhq/mctl-web/commit/abc430e0f4ddede7237126a18e38cfdabcaf1c3d))
* **web:** take the header and fonts from ui.mctl.ai ([953538c](https://github.com/mctlhq/mctl-web/commit/953538ce7f030a73ae156baedffb9db2be54610c))


### Bug Fixes

* **web:** size the short landscape intro from the shared header ([45631f9](https://github.com/mctlhq/mctl-web/commit/45631f97f6a702bcf587e778f0ce70c0c5d75427))

## [7.35.2](https://github.com/mctlhq/mctl-web/compare/7.35.1...7.35.2) (2026-12-18)


### Bug Fixes

* **web:** retire the human Platform and Approach pages ([90d578d](https://github.com/mctlhq/mctl-web/commit/90d578d8d64b251dd447b99ea256cbf1d7ac9771))
* **web:** retire the human Platform and Approach pages ([4426386](https://github.com/mctlhq/mctl-web/commit/4426386588f382d4c77bbf2dce2a487f624ddc8c))

## [7.35.1](https://github.com/mctlhq/mctl-web/compare/7.35.0...7.35.1) (2026-12-18)


### Bug Fixes

* **web:** clarify app setup and restore developer pages ([c6b4185](https://github.com/mctlhq/mctl-web/commit/c6b418539c516cc40e8b081714d4d9aef8bcc9d8))
* **web:** clarify app setup and restore developer pages ([b5e9955](https://github.com/mctlhq/mctl-web/commit/b5e9955d7d9cb1eadf1162c2fe19dcd515ece458))

## [7.35.0](https://github.com/mctlhq/mctl-web/compare/7.34.2...7.35.0) (2026-12-17)


### Features

* **web:** clarify room examples and add copyable setup prompts ([517754c](https://github.com/mctlhq/mctl-web/commit/517754c68c0ae64a269cd301496bdbb610cf48f0))
* **web:** explore MCP apps in an interactive 3D room ([63d6263](https://github.com/mctlhq/mctl-web/commit/63d6263528e67d7f24d7ee8304056ed8f5db6f3a))
* **web:** make room controls and MCP setup easier to discover ([2fc8700](https://github.com/mctlhq/mctl-web/commit/2fc87001ee8df26a6d19fe0535d8b497b690c449))
* **web:** prepare the interactive MCTL room and social previews for release ([b19e4a8](https://github.com/mctlhq/mctl-web/commit/b19e4a8bcd6cffa4dfeb15c8ce58af8893ac8b4f))
* **web:** prepare the interactive room, social cards and fallback for release ([6a4192b](https://github.com/mctlhq/mctl-web/commit/6a4192b80869b0d8a2a708a34f3a90ed3a6abf9e))
* **web:** simplify setup links, Contact and the privacy policy ([d227d56](https://github.com/mctlhq/mctl-web/commit/d227d56ef3db7d9331c612a058d4ae2152c54570))
* **web:** weave the MCTL room mark from translucent 3D particles ([c4d3278](https://github.com/mctlhq/mctl-web/commit/c4d32788766af8b2eecbd6ee00cecdea27501e54))


### Bug Fixes

* **deps:** resolve Vite 8.3.7 for CVE-2026-140097 ([106942a](https://github.com/mctlhq/mctl-web/commit/106942ab8487a966fdb5933792ccd9ad45917589))
* **privacy:** keep one email and response window in Contact ([cd12f19](https://github.com/mctlhq/mctl-web/commit/cd12f19d62e45293247766af6074a7cd70fe399d))
* **web:** balance scene replies and refine setup, navigation and contact layouts ([14633b2](https://github.com/mctlhq/mctl-web/commit/14633b213bf2dd49548a6293454d1408927bf5db))
* **web:** check contact editability, both scope controls and copy actions ([d6fdb13](https://github.com/mctlhq/mctl-web/commit/d6fdb13dc364bcd30945af5ef531d70e7a28ac38))
* **web:** check generated page completeness, contact controls and access descriptions ([addb5be](https://github.com/mctlhq/mctl-web/commit/addb5be5176528f144b9a21a413656924feaf3e1))
* **web:** enforce named robots policy and reject per-crawler overrides ([7be7fa5](https://github.com/mctlhq/mctl-web/commit/7be7fa592f48f2357d5d1f5d871ce6762e758a63))
* **web:** fit mobile room, apps and contact screens and serve preview-local cards ([de395c6](https://github.com/mctlhq/mctl-web/commit/de395c621a10af889f45d6a7a18ebd1a662cdb70))
* **web:** handle keyboard hotspot selection and parse the generated document head ([b8ae0c3](https://github.com/mctlhq/mctl-web/commit/b8ae0c3223cdb423f8e2c77dfae9266411a24e4d))
* **web:** inspect noscript metadata for redirects during static validation ([4504cf2](https://github.com/mctlhq/mctl-web/commit/4504cf2ac08d2ef320d42a1c433b813860bd0cc0))
* **web:** invalidate pending scene initialization on context loss and check unique DOM targets ([d6482af](https://github.com/mctlhq/mctl-web/commit/d6482afa66fb1a780b6cf6edb96ca3cd5d0ca38d))
* **web:** keep contact footer in view on tall laptops ([4e627e9](https://github.com/mctlhq/mctl-web/commit/4e627e9f1a7c2be8ada591696cf25e79b2dc0eed))
* **web:** keep setup dialogs visible from the mobile room ([b2dc990](https://github.com/mctlhq/mctl-web/commit/b2dc99020c8f24752a0a243df70f6f7f80573cf9))
* **web:** lead with the mobile headline and keep app copy assistant-neutral ([4c899ee](https://github.com/mctlhq/mctl-web/commit/4c899ee17ac706fec9e73e895785f5bb1e9507cd))
* **web:** match contact controls to the neutral palette and keep privacy in the footer ([142b020](https://github.com/mctlhq/mctl-web/commit/142b020e4feeaf5f4df63e7a536501a2a528d718))
* **web:** preserve legacy contact navigation and verify the full social card ([03a57a4](https://github.com/mctlhq/mctl-web/commit/03a57a49f8df55d1bdbbe8e58d598add1d0aef63))
* **web:** reject unintended page refreshes and hide inert copy controls without JS ([6a39ab7](https://github.com/mctlhq/mctl-web/commit/6a39ab7a95371660c81c37bb5649a50ab8ff7a84))
* **web:** resolve cards at runtime and preserve public bookmark destinations ([e087470](https://github.com/mctlhq/mctl-web/commit/e087470ca611ccb5d15f50c8ed7a0978ab1d5092))
* **web:** retain directory bookmarks and job browsing and check both Academy scopes ([3df294c](https://github.com/mctlhq/mctl-web/commit/3df294c88dd9b49859eeb80cd490b7f3b3d106cc))
* **web:** retain keyboard focus across room views and verify robots directives ([ca7fccc](https://github.com/mctlhq/mctl-web/commit/ca7fccc5285c02c77821aa0e482fe04b991763a2))
* **web:** validate both browser modes, exact static redirects and privacy sections ([c3a316b](https://github.com/mctlhq/mctl-web/commit/c3a316b2ff704c47fa8cb18496a51b7b168d29e2))
* **web:** validate HTML parsing, inherited form state and visible permissions ([a82697e](https://github.com/mctlhq/mctl-web/commit/a82697e46529619c9a08b7853d9af0b98704f9b9))
* **web:** verify rendered page structure, canonical links and dialog placement ([e8855ce](https://github.com/mctlhq/mctl-web/commit/e8855ce46c7a3f0c806a946935debf69ce5e5a87))

## [7.34.2](https://github.com/mctlhq/mctl-web/compare/7.34.1...7.34.2) (2026-12-15)


### Bug Fixes

* **seo:** lead mctl.ai titles and meta with MCTL positioning ([d5363d8](https://github.com/mctlhq/mctl-web/commit/d5363d8e8c3a364d8f4fa7d3773714891f4295f5))
* **seo:** lead mctl.ai titles and meta with MCTL positioning ([401a679](https://github.com/mctlhq/mctl-web/commit/401a679a57754dd7a34d613adffe78cd2d2e1f9e))
* **ui:** balance footer spacing and light up the wordmark on hover ([d3fa42a](https://github.com/mctlhq/mctl-web/commit/d3fa42a4b357fb6bdb63c780f0cc760446826221))
* **ui:** balance footer spacing and light up the wordmark on hover ([fdd040d](https://github.com/mctlhq/mctl-web/commit/fdd040d9577c7441051c8dc7056934db06434b08))

## [7.34.1](https://github.com/mctlhq/mctl-web/compare/7.34.0...7.34.1) (2026-12-15)


### Bug Fixes

* the Job Feed host is jf.mctl.ai, not jb.mctl.ai ([b1b3e37](https://github.com/mctlhq/mctl-web/commit/b1b3e37a1d6c2277716384193b76ed7ba42f9ae4))

## [7.34.0](https://github.com/mctlhq/mctl-web/compare/7.33.1...7.34.0) (2026-12-14)


### Features

* add a way back to the apps after the release demo ([572473d](https://github.com/mctlhq/mctl-web/commit/572473de7ecc1461d4e7607dea753865a81e4e12))
* post-launch UX refinement for home and approach ([0bf264b](https://github.com/mctlhq/mctl-web/commit/0bf264b6b0dce5ae5ca1d4897b4efa85e5d641a6))


### Bug Fixes

* keep a no-JavaScript fallback for old fragments ([e98db9f](https://github.com/mctlhq/mctl-web/commit/e98db9f2efbed1d3edf6ff775fd63cd2bda26d23))

## [7.33.1](https://github.com/mctlhq/mctl-web/compare/7.33.0...7.33.1) (2026-12-14)


### Bug Fixes

* require patched BusyBox packages in the nginx runtime ([4bbaddb](https://github.com/mctlhq/mctl-web/commit/4bbaddb3fe66060d6773c58734b87bf818e6002c))
* require patched BusyBox packages in the nginx runtime ([e3ca635](https://github.com/mctlhq/mctl-web/commit/e3ca6359efc66b7307f17822a7bd6202e1178e1a))

## [7.33.0](https://github.com/mctlhq/mctl-web/compare/7.32.0...7.33.0) (2026-12-14)


### Features

* connect the app directory to the interactive release demo ([9d46f75](https://github.com/mctlhq/mctl-web/commit/9d46f7543ba1ccbd60841245b75524a9169d38c7))
* connect the app directory to the interactive release demo ([ed54e7a](https://github.com/mctlhq/mctl-web/commit/ed54e7aeb1ac838b0c45f406d18f7768245fd31c))

## [7.32.0](https://github.com/mctlhq/mctl-web/compare/7.31.0...7.32.0) (2026-12-14)


### Features

* drop the platform offer and tidy the mobile footer ([f72c4fd](https://github.com/mctlhq/mctl-web/commit/f72c4fde2f7166064d5cce80d5d11511fc7be081))
* drop the platform offer and tidy the mobile footer ([567af9f](https://github.com/mctlhq/mctl-web/commit/567af9fb2b007e3fc4829d38e940fc459059ce23))


### Bug Fixes

* keep legacy platform anchors pointing at the platform page ([c585f7f](https://github.com/mctlhq/mctl-web/commit/c585f7fb04fe459f330151bd2cf73668ceb75ab8))

## [7.31.0](https://github.com/mctlhq/mctl-web/compare/7.30.0...7.31.0) (2026-12-14)


### Features

* pin the hub stylesheets to ui.mctl.ai 0.23.0 ([9b597e8](https://github.com/mctlhq/mctl-web/commit/9b597e8e8c1da0dbe9dc1883a846d928b7c3234d))
* pin the hub stylesheets to ui.mctl.ai 0.23.0 ([769d2b2](https://github.com/mctlhq/mctl-web/commit/769d2b2c5092a021c50be60353a4aa6293351334))

## [7.30.0](https://github.com/mctlhq/mctl-web/compare/7.29.0...7.30.0) (2026-12-14)


### Features

* align the hub bar, footer, and first screens ([7b90c10](https://github.com/mctlhq/mctl-web/commit/7b90c106e17181dd06faf65b15f4535de2aba657))
* align the hub bar, footer, and first screens ([f5cb6ce](https://github.com/mctlhq/mctl-web/commit/f5cb6ce44f397fc42d4d0c44284ca4a483fc98f4))


### Bug Fixes

* keep invited sign-in on the platform steps ([6ad5f3f](https://github.com/mctlhq/mctl-web/commit/6ad5f3f2d7fd814f1219fd963ea2887c5d9fe6a7))
* keep platform board focus order on narrow screens ([15c2425](https://github.com/mctlhq/mctl-web/commit/15c242580efdb899872d79af118ddabfd4660c28))
* restore mobile header layout and demo pulse pause ([fdd726e](https://github.com/mctlhq/mctl-web/commit/fdd726e6ee3dbf658a504e312ecef59a7f3351ad))
* route invited platform sign-in through OIDC ([29b1753](https://github.com/mctlhq/mctl-web/commit/29b1753a0e56d6693617564383387f407d3e28ba))

## [7.29.0](https://github.com/mctlhq/mctl-web/compare/7.28.0...7.29.0) (2026-12-13)


### Features

* fit the hub first screen on a 1728×1117 display ([6d8c815](https://github.com/mctlhq/mctl-web/commit/6d8c81531dc7e2658d04f6e6ac10a5fd25a800ca))
* **web:** fit the hub first screen on a 1728×1117 display ([ea68a52](https://github.com/mctlhq/mctl-web/commit/ea68a520c4b3f1d6e5b2ac102646b7a0bf518128))

## [7.28.0](https://github.com/mctlhq/mctl-web/compare/7.27.1...7.28.0) (2026-12-13)


### Features

* **web:** launch the app directory and interactive agent walkthrough ([35e6e72](https://github.com/mctlhq/mctl-web/commit/35e6e72f90b293d9ab23056a3a56e2cfbfa2b04e))
* **web:** publish the app directory and interactive MCTL release walkthrough ([8d0d96e](https://github.com/mctlhq/mctl-web/commit/8d0d96e5f11e13d71d5cb69a580cd0ed8883498b))


### Bug Fixes

* **web:** distinguish a held decision from approval in the timeline ([74c833f](https://github.com/mctlhq/mctl-web/commit/74c833f13fc7b216b79abbcbed8bcb4bc06af7c0))
* **web:** fit the invitation form beside the platform introduction ([e8aae84](https://github.com/mctlhq/mctl-web/commit/e8aae8495387d3b1181f024e9c3998a5946bee84))
* **web:** keep a single home link and use plain footer copyright ([218038d](https://github.com/mctlhq/mctl-web/commit/218038d7ffca1b974559ce42c751041d729cf395))
* **web:** keep bookmark markup stable during hydration ([859d2df](https://github.com/mctlhq/mctl-web/commit/859d2df3b94d773ebd62c67b48043d733cd5361e))
* **web:** register browser tools once per walkthrough instance ([626f252](https://github.com/mctlhq/mctl-web/commit/626f2524b21df3d832c5855e9ee4b0a971571ffe))
* **web:** show the reported live version during release verification ([5b33f4a](https://github.com/mctlhq/mctl-web/commit/5b33f4a394b0023e4f47d3760e890a7dbd70e78a))
* **web:** wait for the human decision and restore script-free bookmarks ([ff3692b](https://github.com/mctlhq/mctl-web/commit/ff3692b6c5cf07d19fe5b9af1d67e4567ff61923))

## [7.27.1](https://github.com/mctlhq/mctl-web/compare/7.27.0...7.27.1) (2026-12-12)


### Bug Fixes

* **web:** preserve invited sign-in contrast in both themes ([bd880a2](https://github.com/mctlhq/mctl-web/commit/bd880a2e6386df7f4d6c7f3bdbb69cf4b94004f9))
* **web:** preserve invited sign-in contrast in both themes ([e5c035b](https://github.com/mctlhq/mctl-web/commit/e5c035b2e39ca9d4d2723d3f38af4bf3994c8b58))

## [7.27.0](https://github.com/mctlhq/mctl-web/compare/7.26.0...7.27.0) (2026-12-12)


### Features

* **web:** streamline the app landing and separate approach and contact pages ([995d6ce](https://github.com/mctlhq/mctl-web/commit/995d6cefb70ab3cb007bfbec405a366facf13e29))
* **web:** streamline the app landing and separate approach and contact pages ([51a83bd](https://github.com/mctlhq/mctl-web/commit/51a83bdba6187ce54d3d0d75b709ac4399167463))


### Bug Fixes

* **web:** keep invitation login reachable after navigation and preserve contact bookmarks ([a58052b](https://github.com/mctlhq/mctl-web/commit/a58052b59e711c22c38d5cd1dbbe683e390d1b61))
* **web:** keep invited entry outside the form and localize new page copy ([ec6267a](https://github.com/mctlhq/mctl-web/commit/ec6267a7a1d9838e5a57cb0c270cf1b5d8667c81))

## [7.26.0](https://github.com/mctlhq/mctl-web/compare/7.25.1...7.26.0) (2026-12-12)


### Features

* **csp:** enforce script-src hashes instead of 'unsafe-inline' ([b7eeb57](https://github.com/mctlhq/mctl-web/commit/b7eeb5701cefeced0958dea32a4ac3c536ba5113))
* **csp:** enforce script-src hashes instead of 'unsafe-inline' ([74d2a27](https://github.com/mctlhq/mctl-web/commit/74d2a27e57a874916d1f031c790291fe787eec7d)), closes [#30](https://github.com/mctlhq/mctl-web/issues/30)
* **site:** connect the app catalog to Kubernetes onboarding ([15fbb9b](https://github.com/mctlhq/mctl-web/commit/15fbb9b4b6586b91130fb3185580aabd8275b969))
* **site:** connect the app catalog to Kubernetes onboarding ([ccaf48e](https://github.com/mctlhq/mctl-web/commit/ccaf48e5e45f16f55ee0adb82fae77a174f4857e))


### Bug Fixes

* **deps:** clear trivy findings before the simple-git waiver expires ([18dc184](https://github.com/mctlhq/mctl-web/commit/18dc184b0a7d27ac47f9eec09473a0cce8ae5c40))
* **deps:** clear trivy findings before the simple-git waiver expires ([b9d148e](https://github.com/mctlhq/mctl-web/commit/b9d148eb2d04c10eb78f1ead638e6db3fff5e131))
* **site:** keep chapter links focused and give Nuxt pages a single root ([b1d0a90](https://github.com/mctlhq/mctl-web/commit/b1d0a90c39063d1f464fee1aa3a9ffa62fe1c744))
* **site:** preserve bookmarks and sync access actions with the form ([601dbb0](https://github.com/mctlhq/mctl-web/commit/601dbb0901c4c186326a73907a96efda4d60670b))


### Documentation

* **csp:** describe the enforced hashed script-src ([5530e2a](https://github.com/mctlhq/mctl-web/commit/5530e2a1cc3d50e0a83e10a7ae93c6880d9de3e4))

## [7.25.1](https://github.com/mctlhq/mctl-web/compare/7.25.0...7.25.1) (2026-11-29)


### Bug Fixes

* **glovo:** point refusal and expiry mails to the access page ([3014c7a](https://github.com/mctlhq/mctl-web/commit/3014c7a8c783b1edbd5164782cc7faceaf76d6f2))
* **glovo:** point refusal and expiry mails to the access page ([4954320](https://github.com/mctlhq/mctl-web/commit/495432049646759c9b280e3add9ec9a65a7f9b60))

## [7.25.0](https://github.com/mctlhq/mctl-web/compare/7.24.0...7.25.0) (2026-11-29)


### Features

* **worker:** add the Glovo access notification bridge ([efb81ef](https://github.com/mctlhq/mctl-web/commit/efb81ef3792b3e2bac1d92d50e582f2c4bc03173))
* **worker:** add the Glovo access notification bridge ([244d147](https://github.com/mctlhq/mctl-web/commit/244d147051cff0aff349f4653b90830f2dace684))
* **worker:** separate email switch and token-only decide link ([26f2883](https://github.com/mctlhq/mctl-web/commit/26f2883fc06a74b6322c86bb5a1e2845ff4e8ee9))
* **worker:** separate email switch, token-only decide link ([3631f3f](https://github.com/mctlhq/mctl-web/commit/3631f3f89a38aa9b041e3079244cb8a5b96a1273))


### Bug Fixes

* **glovo:** accept the principal-tail label on the owner card ([57738cb](https://github.com/mctlhq/mctl-web/commit/57738cb4e778dee62687e5a4543f405ac378ca33))
* **glovo:** accept the principal-tail label on the owner card ([b6b93cc](https://github.com/mctlhq/mctl-web/commit/b6b93cc8d8086488fea4f238ae4b5e3864b4c526))
* **glovo:** match the approval email to the consent flow ([82059d9](https://github.com/mctlhq/mctl-web/commit/82059d99241db2ec42fbddece369c15da7edf889))
* **glovo:** match the approval email to the consent flow ([a72dba5](https://github.com/mctlhq/mctl-web/commit/a72dba55f5807d6f74e1bbcf1e39cc89e7929c25))
* **worker:** atomic fixed-window rate limiter on a Durable Object ([dd7f22d](https://github.com/mctlhq/mctl-web/commit/dd7f22d77e51ec81aa8e99941ce5e0460614dbeb))
* **worker:** fixed-window atomic rate limiter on a Durable Object ([5fbd742](https://github.com/mctlhq/mctl-web/commit/5fbd742655ba8b69617f712ce8ca73dae5399e6b))
* **worker:** type-check and length-bound form fields, cap Telegram text ([d60acef](https://github.com/mctlhq/mctl-web/commit/d60acef5aad6f6509c53ef1ee319264ba16ed700))
* **worker:** validate form field types and lengths, cap Telegram text ([95dfd33](https://github.com/mctlhq/mctl-web/commit/95dfd33a6368b487101443dfa76734cdaed2cfa4))

## [7.24.0](https://github.com/mctlhq/mctl-web/compare/7.23.0...7.24.0) (2026-11-19)


### Features

* **csp:** add stricter Content-Security-Policy-Report-Only header ([1b66546](https://github.com/mctlhq/mctl-web/commit/1b66546eac6a8572a6052c0a3b06b539d00cac01))
* **csp:** ship a stricter Content-Security-Policy-Report-Only header ([2a41bba](https://github.com/mctlhq/mctl-web/commit/2a41bba611157f5ddb0d64b93b4bdc8876b03870))


### Bug Fixes

* **csp:** skip comments and style bodies by position, not by replace ([85a71ff](https://github.com/mctlhq/mctl-web/commit/85a71fffa4e25abc176ab399fac23288f4f275e3))
* **csp:** tolerant script end tags, real attr parsing, reject inline handlers ([6d2d263](https://github.com/mctlhq/mctl-web/commit/6d2d263d3774266d25d0ec19d364a44d9d4132ca))
* **docker:** move base to nginx/nginx-unprivileged 1.31.9 ([d70cb55](https://github.com/mctlhq/mctl-web/commit/d70cb557488b055b8d6052a13ebd2adf01d974df))
* **docker:** move base to nginx/nginx-unprivileged 1.31.9 ([d1ab7c3](https://github.com/mctlhq/mctl-web/commit/d1ab7c362faea7b95c271e3a4774b845293500b3))


### Documentation

* **plans:** record the 7.23.0 deploy date for the mctl.ai home copy ([b4c25ae](https://github.com/mctlhq/mctl-web/commit/b4c25ae9d89810a13d718991e8a9fa086fe8a3b4))
* **plans:** record the 7.23.0 deploy date for the mctl.ai home copy ([e586d53](https://github.com/mctlhq/mctl-web/commit/e586d533d598663840f44a12bf1a2519709fc1c5))

## [7.23.0](https://github.com/mctlhq/mctl-web/compare/7.22.1...7.23.0) (2026-11-18)


### Features

* offer Google sign-in next to GitHub when configured ([a1ac0cd](https://github.com/mctlhq/mctl-web/commit/a1ac0cd9eb699e9e97d60524a2217dce20ec801a))
* offer Google sign-in next to GitHub when configured ([45066a6](https://github.com/mctlhq/mctl-web/commit/45066a6fe6104d20fa63361dbeb66bda69caa552))
* **seo:** describe MCTL the same way on the home page ([98c1481](https://github.com/mctlhq/mctl-web/commit/98c14818b1f9f7c13f5cecce5f4ea97b59f42556))
* **seo:** describe MCTL the same way on the home page ([6e49958](https://github.com/mctlhq/mctl-web/commit/6e4995813051aae2f3a35a55078daf835d4aba34))


### Bug Fixes

* end Google sessions when Google sign-in is turned off ([27e3e77](https://github.com/mctlhq/mctl-web/commit/27e3e777a110a1956d86f1bfd3d78580e9e17886))

## [7.22.1](https://github.com/mctlhq/mctl-web/compare/7.22.0...7.22.1) (2026-11-16)


### Bug Fixes

* **seo:** 301 redirect /docs to docs.mctl.ai and clean sitemap ([931980a](https://github.com/mctlhq/mctl-web/commit/931980a6a3fba086b512b3e825c08468c70edea1))
* **seo:** 301 redirect /docs to docs.mctl.ai and clean sitemap ([88ec464](https://github.com/mctlhq/mctl-web/commit/88ec464973fa34c883e1155be433d785aab3534c))
* **seo:** address review feedback on docs redirect ([0c6df1d](https://github.com/mctlhq/mctl-web/commit/0c6df1d105125a2b3d142976f8261be482eedcf2))

## [7.22.0](https://github.com/mctlhq/mctl-web/compare/7.21.1...7.22.0) (2026-11-14)


### Features

* **seo:** optimize meta title and snippet for CTR ([6c6697d](https://github.com/mctlhq/mctl-web/commit/6c6697d8b99384bb1efce5f63834f48ac09c91d2))
* **seo:** optimize meta title and snippet for CTR ([d94b1ad](https://github.com/mctlhq/mctl-web/commit/d94b1adb89eaf3dc941d7d0bb2123f6c63a17d14))


### Bug Fixes

* accept empty 2xx tenant body, make turnstile validate.sh pass ([dd277e8](https://github.com/mctlhq/mctl-web/commit/dd277e80ac202617dd4a1b3f839163dea29c1325))
* accept empty 2xx tenant body, make turnstile validate.sh pass ([71773ac](https://github.com/mctlhq/mctl-web/commit/71773acfbd8f4cc9bc4dbe9ce710d6a6beecc01d))
* **signup:** cap new team names at 31 characters ([af0727c](https://github.com/mctlhq/mctl-web/commit/af0727c86b8f3074e820a6ef0863214942a7668e))
* **signup:** cap new team names at 31 characters ([ef343ba](https://github.com/mctlhq/mctl-web/commit/ef343bac3a3021d991735c7b2eda077896c5c347))

## [7.21.1](https://github.com/mctlhq/mctl-web/compare/7.21.0...7.21.1) (2026-11-08)


### Bug Fixes

* ship mctl-design 0.20.2 header spacing ([696d388](https://github.com/mctlhq/mctl-web/commit/696d388f1865864286fba5ce7d214828225aa1de))
* ship mctl-design 0.20.2 header spacing ([1337a84](https://github.com/mctlhq/mctl-web/commit/1337a84722af72b54f3ce468ba5873584beb5168))

## [7.21.0](https://github.com/mctlhq/mctl-web/compare/7.20.0...7.21.0) (2026-11-08)


### Features

* **web:** move the header drawer to the shared mctl-site-header ([74c6e4b](https://github.com/mctlhq/mctl-web/commit/74c6e4bc63cb60d23c5031334671bebee506454d))
* **web:** move the header drawer to the shared mctl-site-header ([9b9f9bf](https://github.com/mctlhq/mctl-web/commit/9b9f9bf620ea7bf5e3e834c311939f1444b95cf9))

## [7.20.0](https://github.com/mctlhq/mctl-web/compare/7.19.0...7.20.0) (2026-11-06)


### Features

* **branding:** add Academy and SeerrSense to footer navigation ([694b56f](https://github.com/mctlhq/mctl-web/commit/694b56faee78dbde76cf2ac67eda03efac40805d))
* **branding:** add Academy and SeerrSense to footer navigation ([83ea7bc](https://github.com/mctlhq/mctl-web/commit/83ea7bcbc823a8494bedd23db6d5165903f02991))

## [7.19.0](https://github.com/mctlhq/mctl-web/compare/7.18.2...7.19.0) (2026-11-06)


### Features

* **seo:** link key docs sections from the landing page ([fa740d4](https://github.com/mctlhq/mctl-web/commit/fa740d4b1f91e47c9298e56fdaa8fb096e43d247))
* **seo:** link key docs sections from the landing page ([fa85d1a](https://github.com/mctlhq/mctl-web/commit/fa85d1a9062fcb54e16d2ce4778a3d3a21f56c87))

## [7.18.2](https://github.com/mctlhq/mctl-web/compare/7.18.1...7.18.2) (2026-11-06)


### Bug Fixes

* **branding:** align static 404 and docs favicons with canonical core ([0749250](https://github.com/mctlhq/mctl-web/commit/074925023b4f6a2a01e08e6de5c78b6d37dcc587))
* **branding:** remove duplicate apple-touch-icon in static docs ([162a195](https://github.com/mctlhq/mctl-web/commit/162a195bec44fbb19ea4447fdb611f01a71adfb7))
* **branding:** replace web favicon badge with canonical platform core ([7a8accf](https://github.com/mctlhq/mctl-web/commit/7a8accf456729ba0dc4058bd02a2dfb436f8815f))
* **branding:** replace web favicon badge with canonical platform core ([33c3e0f](https://github.com/mctlhq/mctl-web/commit/33c3e0f98680a02e7011f36528c56e2402a79383))
* **seo:** update OpenGraph image to 1200x630 terracotta card ([3719880](https://github.com/mctlhq/mctl-web/commit/3719880fc40e07a640101bd51f945e4be231faa1))
* **seo:** update OpenGraph image to 1200x630 terracotta card ([dd9608e](https://github.com/mctlhq/mctl-web/commit/dd9608e751029e6a71a602b627f0a19bb189e630))

## [7.18.1](https://github.com/mctlhq/mctl-web/compare/7.18.0...7.18.1) (2026-11-06)


### Bug Fixes

* **seo:** drop the Deploy in Minutes title claim ([e6ac089](https://github.com/mctlhq/mctl-web/commit/e6ac089dea7f63183dbe124ee9df4244558086d6))
* **seo:** drop the Deploy in Minutes title claim ([a4e67d7](https://github.com/mctlhq/mctl-web/commit/a4e67d771911134bf5b1b9df97f8985e5a860aa4))


### Documentation

* add SEO session report and Claude handoff ([dfe2e1a](https://github.com/mctlhq/mctl-web/commit/dfe2e1afda5390b94000cd830bbca3b10802a7c3))
* add SEO session report and Claude handoff ([e55b167](https://github.com/mctlhq/mctl-web/commit/e55b16776c64d569f3d1a91971ac7d0c12f37c7c))
* link the first content change and portfolio proposal ([c8abad5](https://github.com/mctlhq/mctl-web/commit/c8abad5edc77cec33eeffddde66d8b6ec4f5a401))
* **plans:** record briefs 2 and 5 as shipped ([fbdfdc6](https://github.com/mctlhq/mctl-web/commit/fbdfdc639263a7f37b4558770dd65afad6495c1a))
* **plans:** record briefs 2 and 5 as shipped ([c2bfbd2](https://github.com/mctlhq/mctl-web/commit/c2bfbd289c42ea667eef56bb4c7dde976b7b113e))
* record Alice production verification and proposal review ([f406455](https://github.com/mctlhq/mctl-web/commit/f4064552a4cc2da46235a4b6a570db3baa061947))
* record search research and prioritized content briefs ([185524b](https://github.com/mctlhq/mctl-web/commit/185524bf304d58c3bb81d79045dd616fb5e4c1ef))
* record search research and prioritized content briefs ([97611ac](https://github.com/mctlhq/mctl-web/commit/97611acbe0fc70791b1be0cad2b8b26004857dcd))

## [7.18.0](https://github.com/mctlhq/mctl-web/compare/7.17.0...7.18.0) (2026-11-05)


### Features

* **seo:** add discover meta directive and documentation breadcrumbs ([6e71289](https://github.com/mctlhq/mctl-web/commit/6e71289e8c4e01112dcac68edd4bff0901da055b))
* **seo:** add discover meta directive and documentation breadcrumbs ([23fbe96](https://github.com/mctlhq/mctl-web/commit/23fbe96b9c28b02377f4dfdd21d0bc5d1b160862))
* **seo:** link ecosystem services and add organization schema graph ([98d0e8b](https://github.com/mctlhq/mctl-web/commit/98d0e8b86dca39c625a0979e1a0608803826d0d6))
* **seo:** link ecosystem services and add organization schema graph ([aab7b29](https://github.com/mctlhq/mctl-web/commit/aab7b2900677bd13978640eb772723d7db6985d8))
* **seo:** optimize meta titles, descriptions and Schema.org ecosystem graph ([b0a2095](https://github.com/mctlhq/mctl-web/commit/b0a20951edde71d7f6a89680d3066e46a4397847))
* **seo:** optimize meta titles, descriptions and Schema.org ecosystem graph ([341152f](https://github.com/mctlhq/mctl-web/commit/341152ff320f781094777ad83cc3a45509ff52a8))

## [7.17.0](https://github.com/mctlhq/mctl-web/compare/7.16.0...7.17.0) (2026-10-31)


### Features

* **seo:** optimize meta tags and prevent privacy cannibalization ([60862af](https://github.com/mctlhq/mctl-web/commit/60862afc4de9909184a3e5da9ab79d3bc1b4ff0b))
* **seo:** optimize meta tags and prevent privacy cannibalization ([cc53e4b](https://github.com/mctlhq/mctl-web/commit/cc53e4bbca913f9f3e5c94b97f83ef5e1605ca74))

## [7.16.0](https://github.com/mctlhq/mctl-web/compare/7.15.2...7.16.0) (2026-10-31)


### Features

* centre every section heading on mctl.ai ([b55d650](https://github.com/mctlhq/mctl-web/commit/b55d65004a46cd558a1aa50652dbe9b003b7f927))
* centre every section heading on mctl.ai ([992dd90](https://github.com/mctlhq/mctl-web/commit/992dd901e65604576bc7290a376c68fb6f96acdb))


### Bug Fixes

* **deps:** bump node-forge to 1.4.1 for new HIGH advisories ([73f3035](https://github.com/mctlhq/mctl-web/commit/73f3035daaa4d96adba63ecd13137f546b542a5d))

## [7.15.2](https://github.com/mctlhq/mctl-web/compare/7.15.1...7.15.2) (2026-10-28)


### Dependencies

* bump nginxinc/nginx-unprivileged from `378d0c3` to `b5047b9` ([ce1d93e](https://github.com/mctlhq/mctl-web/commit/ce1d93e52e80d45a797bd9c22977748eee3a332d))
* bump sass from 1.103.1 to 1.106.1 ([b659193](https://github.com/mctlhq/mctl-web/commit/b6591935867abb70924554caf5faffda7a11c8e0))
* bump vue from 3.5.42 to 3.5.44 ([64c6d57](https://github.com/mctlhq/mctl-web/commit/64c6d574f1b1ce1d183f4ab441af02052484b974))
* bump wrangler from 4.127.1 to 4.152.0 ([3ce4d4d](https://github.com/mctlhq/mctl-web/commit/3ce4d4d96d7d6e0ffad73af15b121a4bae3cae4f))

## [7.15.1](https://github.com/mctlhq/mctl-web/compare/7.15.0...7.15.1) (2026-10-26)


### Bug Fixes

* **deps:** bump nuxt's undici to 8.12.3 for CVE-2026-109869 ([13cf8c1](https://github.com/mctlhq/mctl-web/commit/13cf8c1d5dec8d79a15d235ffc37b19112e1ff92))
* **deps:** bump nuxt's undici to 8.12.3 for CVE-2026-109869 ([f7fea44](https://github.com/mctlhq/mctl-web/commit/f7fea446615bc13f15dec3218656801ed732af65))

## [7.15.0](https://github.com/mctlhq/mctl-web/compare/7.14.1...7.15.0) (2026-10-26)


### Features

* centre the hero above the terminal, soften the band edge ([9e8ad5e](https://github.com/mctlhq/mctl-web/commit/9e8ad5ec2b8dd2e15a011eeb72df7fcbd7b2602c))
* centre the hero above the terminal, soften the band edge ([50c771b](https://github.com/mctlhq/mctl-web/commit/50c771b8df7eca9a22ee2982eee8464848fd3977))

## [7.14.1](https://github.com/mctlhq/mctl-web/compare/7.14.0...7.14.1) (2026-10-26)


### Bug Fixes

* centre the access form, single plan and contact form ([76f8fa4](https://github.com/mctlhq/mctl-web/commit/76f8fa44d671681ca8e3a2b2a865627e1ffb3053))
* centre the access form, single plan and contact form ([cfd9d00](https://github.com/mctlhq/mctl-web/commit/cfd9d009ffdca704052982352bca927970512d2b))
* **worker:** approval email sends invitees to sign-in, not the contact form ([50819e5](https://github.com/mctlhq/mctl-web/commit/50819e518a709e8790be8357af4b0a93f4230e83))
* **worker:** approval email sends invitees to sign-in, not the contact form ([885e8ee](https://github.com/mctlhq/mctl-web/commit/885e8eea002c377096eabecc222dccd4ae641bb4))

## [7.14.0](https://github.com/mctlhq/mctl-web/compare/7.13.0...7.14.0) (2026-10-23)


### Features

* adopt the shared public-site layout from mctl-design 0.15.0 ([be9287f](https://github.com/mctlhq/mctl-web/commit/be9287fde07b1335d2f6a966f4bd3f5c445783a8))
* adopt the shared public-site layout from mctl-design 0.15.0 ([96692ac](https://github.com/mctlhq/mctl-web/commit/96692ac589009ddb485abe3788d7125b3f9105ac))


### Bug Fixes

* keep header fallbacks and old-Safari overflow on the site shell ([5b3d2da](https://github.com/mctlhq/mctl-web/commit/5b3d2dad19d8179483d4e14087072becc2c31b5b))

## [7.13.0](https://github.com/mctlhq/mctl-web/compare/7.12.1...7.13.0) (2026-10-23)


### Features

* bridge durable invitation decisions and applicant email ([ba70d6c](https://github.com/mctlhq/mctl-web/commit/ba70d6c811efd64c3af8aea6d477cbd7b3ffb9b4))


### Bug Fixes

* bind decision retries before updating invitation mirror ([fa89cdd](https://github.com/mctlhq/mctl-web/commit/fa89cdd0e16b7d2e1463492308935091d63fa544))
* **deps:** bump vite and launch-editor for HIGH CVEs ([dc20e60](https://github.com/mctlhq/mctl-web/commit/dc20e600a2f64e59d1138b671a5193ed41b7db84))
* **deps:** bump vite and launch-editor for HIGH CVEs ([f902978](https://github.com/mctlhq/mctl-web/commit/f90297825eb9242a49e8058687f174dcc26a6d0a))
* keep invitation queue usable with unreadable records ([56e13a6](https://github.com/mctlhq/mctl-web/commit/56e13a6da0bac3a426b9518596670e57936824e4))
* **ui:** pin design tokens to ui.mctl.ai 0.14.0 ([1a9417a](https://github.com/mctlhq/mctl-web/commit/1a9417a1b41a7b974a7cd1a82d0d91fc1d40c41f))
* **ui:** pin design tokens to ui.mctl.ai 0.14.0 ([f545b67](https://github.com/mctlhq/mctl-web/commit/f545b676bbd18e1b73ac363e4d47de48e3306e09))


### Documentation

* confirm invitation administration production rollout ([df5a5c1](https://github.com/mctlhq/mctl-web/commit/df5a5c1e56560c7dac19ba00f0288f55f9dbb2cf))
* confirm invitation administration production rollout ([654de04](https://github.com/mctlhq/mctl-web/commit/654de04e119ceeea550ccc70d6768b9f5cb13de8))
* confirm one funded starter workspace slot ([8c5a822](https://github.com/mctlhq/mctl-web/commit/8c5a822c298f07d35e163eb72f1d6536663067b7))
* confirm one funded starter workspace slot ([498004d](https://github.com/mctlhq/mctl-web/commit/498004d4b49a24b1e5be6144e0ccffb76ba05190))
* plan bounded starter workspace rollout ([08bc374](https://github.com/mctlhq/mctl-web/commit/08bc374fb59461b30c54b7fda6a4a4b91c33d326))
* record reviewer removal and preview quota reduction ([870777c](https://github.com/mctlhq/mctl-web/commit/870777c07f150f4beb9ac863717a2f341b408d35))
* record reviewer removal and preview quota reduction ([8e18314](https://github.com/mctlhq/mctl-web/commit/8e1831433085c0eeca9415b0e3f43cf96d730f19))
* record signup resource compression candidates ([f8d9038](https://github.com/mctlhq/mctl-web/commit/f8d903843cc032357cfbd07cf5c7bb12861e9d99))
* record signup resource compression candidates ([01eaef6](https://github.com/mctlhq/mctl-web/commit/01eaef634f489551473ffd5070a745ed5d4a9405))

## [7.12.1](https://github.com/mctlhq/mctl-web/compare/7.12.0...7.12.1) (2026-10-19)


### Documentation

* **privacy:** state the 2-year analytics retention ([98ba44b](https://github.com/mctlhq/mctl-web/commit/98ba44bf3df10808b449256f6f4880baa7bf9690))
* **privacy:** state the 2-year analytics retention ([b90798c](https://github.com/mctlhq/mctl-web/commit/b90798c2d7f875fdb1048d4dee283ca7e729c427))

## [7.12.0](https://github.com/mctlhq/mctl-web/compare/7.11.0...7.12.0) (2026-10-18)


### Features

* count mctl.ai visitors with self-hosted Umami ([945321a](https://github.com/mctlhq/mctl-web/commit/945321ad7f5c31808ab5ac9f572d50dfba6867dd))
* count mctl.ai visitors with self-hosted Umami ([eec26ee](https://github.com/mctlhq/mctl-web/commit/eec26eeee28f657e9901970de2f15060577bc599))


### Bug Fixes

* classify invitation delivery failures without secrets ([cb1731a](https://github.com/mctlhq/mctl-web/commit/cb1731a6abde168f8e038d9846b84b5bfa0791b3))
* restore invitation Telegram delivery in Workers ([4bb9b52](https://github.com/mctlhq/mctl-web/commit/4bb9b52a5637626ac50e1f26b9776fbdc68f9b41))
* use supported Workers redirect mode for Telegram ([e2c7839](https://github.com/mctlhq/mctl-web/commit/e2c783940de87dae54be06dbcda476153db8e7f8))


### Documentation

* confirm invitation rollout and automatic delivery recovery ([d692e4b](https://github.com/mctlhq/mctl-web/commit/d692e4b86fa7a20739dd182d828bd4c2ef330e96))
* confirm invitation rollout and signup capacity gates ([7a743c8](https://github.com/mctlhq/mctl-web/commit/7a743c859865436dcc64e2bb9bd18d2fbebbe272))
* **privacy:** cover docs.mctl.ai in the analytics section ([0dd4c11](https://github.com/mctlhq/mctl-web/commit/0dd4c11ef9fa8f4342f4f25288020b6de922277e))
* record complete reviewer reset through MCP ([dea5d3d](https://github.com/mctlhq/mctl-web/commit/dea5d3d39cc1129c9ce67b75dec31ad792592325))
* record complete reviewer reset through MCP ([d90b586](https://github.com/mctlhq/mctl-web/commit/d90b5867bba41c2097cb61a91ea04e04e024a638))
* verify reviewer recreation through portal and MCP ([b5681e1](https://github.com/mctlhq/mctl-web/commit/b5681e1c842940d84dd1c2423f3bf5cffe16f905))
* verify reviewer workspace recreation and MCP isolation ([e858711](https://github.com/mctlhq/mctl-web/commit/e858711a9026f20fe6cfa566657281ca03e53933))

## [7.11.0](https://github.com/mctlhq/mctl-web/compare/7.10.1...7.11.0) (2026-10-18)


### Features

* save invitation requests before notifying reviewers ([d83c72a](https://github.com/mctlhq/mctl-web/commit/d83c72a43f2ab29a999ede821b3886942753f815))
* save invitation requests before notifying reviewers ([61479a8](https://github.com/mctlhq/mctl-web/commit/61479a85b36bc72c3b081fed2de97edf0eaf7b96))


### Bug Fixes

* preserve legacy sessions in invitation entry ([8b9d271](https://github.com/mctlhq/mctl-web/commit/8b9d27134c4f9d15479015da4f401c9ae92c5ff5))
* preserve live identity when switching invitation forms ([a0bdfe9](https://github.com/mctlhq/mctl-web/commit/a0bdfe9e6dd2226f4c608824237ed44099940ed3))
* recover invitation delivery scans without hiding errors ([58466fd](https://github.com/mctlhq/mctl-web/commit/58466fdbc2f4cbb64a549f74331ba4f8d680a574))
* retain invitation sign-in feedback and recover invalid cursors ([a5984b1](https://github.com/mctlhq/mctl-web/commit/a5984b177a602ac187a60b8c538428d710e0b088))


### Documentation

* close production MCP deletion acceptance ([76c187a](https://github.com/mctlhq/mctl-web/commit/76c187a8bd2fd85c90a8d186c27d31a89f8ee029))
* close production MCP deletion acceptance ([1922b80](https://github.com/mctlhq/mctl-web/commit/1922b804bc006b6b36fac6fa27df284615624136))
* record customer deletion review and remaining rollout ([acae034](https://github.com/mctlhq/mctl-web/commit/acae03476a27ad8e56dbeea291f56a8ff67bea18))
* record customer deletion review and remaining rollout ([9a9033c](https://github.com/mctlhq/mctl-web/commit/9a9033c506dcb19f01576efcb0a35f24871d3c82))
* record deletion cancellation and portal rollout ([c924e5a](https://github.com/mctlhq/mctl-web/commit/c924e5aa15e17ec1e017a4af0de770f2bd43f149))
* record deletion cancellation and portal rollout ([218da17](https://github.com/mctlhq/mctl-web/commit/218da173ba108d4fd750d47ff4d21c4b49b909aa))
* record portal cleanup and deletion rollout gates ([51b48f1](https://github.com/mctlhq/mctl-web/commit/51b48f1c0544ecff6f285abf74f67ff2e108bd4d))
* record portal cleanup and deletion rollout gates ([fe0c9e0](https://github.com/mctlhq/mctl-web/commit/fe0c9e091c648826db4991a0341f0ee07e5e9afb))

## [7.10.1](https://github.com/mctlhq/mctl-web/compare/7.10.0...7.10.1) (2026-10-18)


### Bug Fixes

* drop transitional port 80, restore build-time nginx -t ([9017c22](https://github.com/mctlhq/mctl-web/commit/9017c223fff2f629d6e0bbe77348321e6f65e9f5))
* drop transitional port 80, restore build-time nginx -t ([0a9fc19](https://github.com/mctlhq/mctl-web/commit/0a9fc19ac9eedd925492c9f34e679fdccdc3958c))

## [7.10.0](https://github.com/mctlhq/mctl-web/compare/7.9.0...7.10.0) (2026-10-17)


### Features

* revoke customer sessions through a pinned machine endpoint ([8de2c38](https://github.com/mctlhq/mctl-web/commit/8de2c384996dbbcf45145ff8b17f1dbac25f123d))
* revoke customer sessions through a pinned machine endpoint ([821fe42](https://github.com/mctlhq/mctl-web/commit/821fe42ae50e66205bff9834ac73fe99971c3e40))
* run the image as non-root on nginx-unprivileged ([3feaada](https://github.com/mctlhq/mctl-web/commit/3feaada7802a7a35678325b660ab35cfd36c4eb9))
* run the image as non-root on nginx-unprivileged ([d4e1f19](https://github.com/mctlhq/mctl-web/commit/d4e1f1925c0c43fdd0ba7864b62ad15e3423a1d6))


### Bug Fixes

* expose both ports while nginx still listens on 80 ([d878b15](https://github.com/mctlhq/mctl-web/commit/d878b158d1dbf55174c72b925ca1e99d24da2e25))
* preserve revocation progress across large session scans ([e4f53c1](https://github.com/mctlhq/mctl-web/commit/e4f53c1950807c03c55db4eff88944e8448fbf59))


### Documentation

* correct workflow namespace in signup baseline ([cce083a](https://github.com/mctlhq/mctl-web/commit/cce083a58b8085f7049221a716d7369217a58781))
* plan post-acceptance onboarding stages ([097f8b8](https://github.com/mctlhq/mctl-web/commit/097f8b854953dd9c0d844485b69bea0c6d869603))
* plan post-acceptance onboarding stages ([6c59211](https://github.com/mctlhq/mctl-web/commit/6c592112ee3468495899948620effe70c5f354c8))
* record onboarding production acceptance ([b6f8b06](https://github.com/mctlhq/mctl-web/commit/b6f8b06803d6de60dab27d9089c3fdf8c9616a0b))
* record onboarding production acceptance ([d708b79](https://github.com/mctlhq/mctl-web/commit/d708b793e9462da048b00795482b51174281af4f))
* record signup capacity and mutation check evidence ([ec00542](https://github.com/mctlhq/mctl-web/commit/ec00542ccd1d35e047981378f6af37e61dc32898))
* track complete customer deletion through MCP ([66fa007](https://github.com/mctlhq/mctl-web/commit/66fa007622d82dd7ba0fe1a0d5182a9fd0fb0464))
* track complete customer deletion through MCP ([f6c3f49](https://github.com/mctlhq/mctl-web/commit/f6c3f496b8d23d262c877437c0e36eb050ae4e01))

## [7.9.0](https://github.com/mctlhq/mctl-web/compare/7.8.1...7.9.0) (2026-10-17)


### Features

* explain the verified workspace-ready follow-up ([599dbdd](https://github.com/mctlhq/mctl-web/commit/599dbddaea3a29e71029f128f39dac26c6ec171a))
* explain verified workspace-ready follow-up ([0ee8ec8](https://github.com/mctlhq/mctl-web/commit/0ee8ec8d84634a8c0a4d44384f30f9eca124ca4b))


### Documentation

* record live customer MCP acceptance and cutover decision ([2537727](https://github.com/mctlhq/mctl-web/commit/2537727e239a727a70c44abd3247ebcf227d761c))
* record live workspace and portal acceptance ([cdc748f](https://github.com/mctlhq/mctl-web/commit/cdc748f7894f3aee2cce59fbe21f28fd7f4ed235))
* record live workspace and portal acceptance ([1d3f2a9](https://github.com/mctlhq/mctl-web/commit/1d3f2a9ef475e685407d03b0cc39fd227d9a9e29))
* replace the superseded principal launch dependency ([acb8533](https://github.com/mctlhq/mctl-web/commit/acb8533d8390de34452fb40ab2d0566e8d43f817))

## [7.8.1](https://github.com/mctlhq/mctl-web/compare/7.8.0...7.8.1) (2026-10-17)


### Bug Fixes

* acknowledge requests and correct notification links ([c0d9a7d](https://github.com/mctlhq/mctl-web/commit/c0d9a7df56320e5887c68f5ebf19f3778109a0ac))
* acknowledge workspace requests and correct notification links ([4b7b43e](https://github.com/mctlhq/mctl-web/commit/4b7b43ec13884028a036ee58504ebc6b740afc90))
* preserve drafts during initial session lookup ([d6eb595](https://github.com/mctlhq/mctl-web/commit/d6eb595408881268ff1494f0dbc13466f5556c24))


### Documentation

* reconcile onboarding rollout and acceptance status ([be90213](https://github.com/mctlhq/mctl-web/commit/be902130a3798d350fc0dfbbc688b6fdd7605f0e))
* reconcile onboarding rollout and acceptance status ([34ddb92](https://github.com/mctlhq/mctl-web/commit/34ddb92b94b36473762b64a24e3321881f8e1558))
* record customer rollout and live acceptance boundaries ([4e47a85](https://github.com/mctlhq/mctl-web/commit/4e47a85d717fb7104c83c83539dcf354f69c9126))
* record customer rollout and live acceptance boundaries ([cb862d7](https://github.com/mctlhq/mctl-web/commit/cb862d7ca5be4d58c4ea9ff36dde3fdbecca5e79))
* record the principal-mode gate for public onboarding ([cac6efc](https://github.com/mctlhq/mctl-web/commit/cac6efc31a0646c0cd38f86f7939b110b116061b))
* record the principal-mode gate for public onboarding ([d71c4d8](https://github.com/mctlhq/mctl-web/commit/d71c4d81ea8bcf7d658923859cf4ef2dced2088d))

## [7.8.0](https://github.com/mctlhq/mctl-web/compare/7.7.1...7.8.0) (2026-10-16)


### Features

* **auth:** ZITADEL sign-in UI behind the auth_flow switch ([a259238](https://github.com/mctlhq/mctl-web/commit/a25923865127e51d6673d5f6cf90337c80bddbad))
* **auth:** ZITADEL sign-in UI behind the auth_flow switch ([d08e910](https://github.com/mctlhq/mctl-web/commit/d08e91023364bc366f18f1c0cc29c753b2793388))
* **worker:** ZITADEL sign-in with server-side sessions ([3db9c1a](https://github.com/mctlhq/mctl-web/commit/3db9c1abbcd46c499a15036d37de6cfcf3cae548))
* **worker:** ZITADEL sign-in with server-side sessions ([baa77a4](https://github.com/mctlhq/mctl-web/commit/baa77a433d6d6574d6daa34f9da709faa779fdd0))


### Bug Fixes

* **auth:** address C1b review findings ([abe3864](https://github.com/mctlhq/mctl-web/commit/abe3864473884dae2f2acad054e6d049865a42cc))
* **auth:** end a session only when one can exist, and only on a 2xx ([e8dba1f](https://github.com/mctlhq/mctl-web/commit/e8dba1fc534a71258abfa24bce34db6d0f5a3cbc))
* **worker:** address C1a review findings ([6d486e4](https://github.com/mctlhq/mctl-web/commit/6d486e4fcfebdf0f44350079079b1ee0ad7e2de8))
* **worker:** keep a rate-limited callback on the site, log refusal codes ([6909cac](https://github.com/mctlhq/mctl-web/commit/6909cacffbea30d977dbfdc482b1976d93aefa06))

## [7.7.1](https://github.com/mctlhq/mctl-web/compare/7.7.0...7.7.1) (2026-10-16)


### Bug Fixes

* adopt design 0.7 and simplify site styling ([d649e93](https://github.com/mctlhq/mctl-web/commit/d649e934503f92d2e66a618927dae26af499b9b2))
* adopt design 0.7 and simplify site styling ([35fbe48](https://github.com/mctlhq/mctl-web/commit/35fbe48dc5976bab61cd747d4fd5a1a8d0f17c5e))

## [7.7.0](https://github.com/mctlhq/mctl-web/compare/7.6.2...7.7.0) (2026-10-16)


### Features

* adopt shared public site typography and colors ([37e7bbf](https://github.com/mctlhq/mctl-web/commit/37e7bbfd547a5ed391a159aedae30eafcb593263))
* use shared public site shell tokens ([e60eac9](https://github.com/mctlhq/mctl-web/commit/e60eac9b90ed85665cc8c15e0397e54888c9065f))
* use shared typography and semantic colors across site ([6def1b0](https://github.com/mctlhq/mctl-web/commit/6def1b053b86367f654732b191ea7ac98d85122b))


### Bug Fixes

* center header wordmark without baseline offset ([62718ed](https://github.com/mctlhq/mctl-web/commit/62718ed262edfbfe883edf627241d2c204bfb1e2))
* preserve site styles when design CDN is unavailable ([610f27b](https://github.com/mctlhq/mctl-web/commit/610f27b60140548e48ec0be03b050c4691efdd7a))


### Documentation

* **plan:** record owner sign-off on B1 shape after B0 ([517d888](https://github.com/mctlhq/mctl-web/commit/517d8887334ba6b13bce1ccb6ba5fd927f44eec4))
* **plan:** record owner sign-off on B1 shape after B0 ([6dc171d](https://github.com/mctlhq/mctl-web/commit/6dc171d07eeb46de42d6373284d1cf55c815902f))
* **plan:** record phase 0 local identity hook validation ([d312308](https://github.com/mctlhq/mctl-web/commit/d312308c4016cadc99ba0accfb589cbb81136786))
* **plan:** record phase 0 local identity hook validation ([8eabd70](https://github.com/mctlhq/mctl-web/commit/8eabd70a065f805e388f29a57bdb9204ac8a70e8))
* **plans:** record B0 spike results for stage B ([7f779f0](https://github.com/mctlhq/mctl-web/commit/7f779f0df9ae15f44bd75a9ace9ba4871756464d))
* **plans:** record B0 spike results for stage B ([d96377b](https://github.com/mctlhq/mctl-web/commit/d96377b006565bc0374c2a2dd940fdf7d7f727aa))

## [7.6.2](https://github.com/mctlhq/mctl-web/compare/7.6.1...7.6.2) (2026-10-15)


### Bug Fixes

* **worker:** refuse a primary verified email without an @ at sign-in ([6ef3113](https://github.com/mctlhq/mctl-web/commit/6ef3113358bc878c46b17e4e2d4afa933b1a7d36))
* **worker:** sign the whole GitHub identity and expire it ([a5749d4](https://github.com/mctlhq/mctl-web/commit/a5749d45e179473f9c924bb1d2c93e8a74b0ae12))


### Documentation

* **plan:** customer access scope, ready email and grants stage ([1c6e0bd](https://github.com/mctlhq/mctl-web/commit/1c6e0bd3a33dc0d9cf4b31a9935bacd08ae58e8a))
* **plan:** customer access scope, ready email and grants stage ([ade4773](https://github.com/mctlhq/mctl-web/commit/ade477360c5886bfc1aaf14b5b525f845f1c42c5))
* **plan:** principal-keyed example, readiness check, revocation bound ([653710c](https://github.com/mctlhq/mctl-web/commit/653710cb9d04bd1107c44f62f65f425e149be92d))

## [7.6.1](https://github.com/mctlhq/mctl-web/compare/7.6.0...7.6.1) (2026-10-15)


### Bug Fixes

* **auth:** persist the identity and clear the auth fragment for real ([f5db103](https://github.com/mctlhq/mctl-web/commit/f5db1038c89346e458db24dabfa8afc6f465ae2c)), closes [#133](https://github.com/mctlhq/mctl-web/issues/133)
* **auth:** send the signed GitHub identity back unchanged ([598cf93](https://github.com/mctlhq/mctl-web/commit/598cf93157ea6103671292316ebf04e0b5131d9c))
* **auth:** send the signed GitHub identity back unchanged ([f4e093d](https://github.com/mctlhq/mctl-web/commit/f4e093d4c3e4f3e73c8b821877473148148288b2)), closes [#133](https://github.com/mctlhq/mctl-web/issues/133)


### Documentation

* **auth:** state that the earlier of the two expiries decides ([ac17fc9](https://github.com/mctlhq/mctl-web/commit/ac17fc962cac3f4f83f7a71ca5a4b14f3f119cbb))
* **plans:** make B0 the gate for isolation and fresh identity data ([5b96b64](https://github.com/mctlhq/mctl-web/commit/5b96b64bba25a16ff202d04db81a4466a7a6c7b7))
* **plans:** stage A done, prepare stage B for ZITADEL Login V2 ([6d7dd1f](https://github.com/mctlhq/mctl-web/commit/6d7dd1fea866916fed011a4d042efcce15d81e68))
* **plans:** stage A done, prepare stage B for ZITADEL Login V2 ([2fe2a4d](https://github.com/mctlhq/mctl-web/commit/2fe2a4d21aa7283e7b617942947234d2c0603020))
* **plans:** tighten B0 spike to the real Login V2 paths ([862b01b](https://github.com/mctlhq/mctl-web/commit/862b01bd7c25d72fc8176874233345a28cefa560))

## [7.6.0](https://github.com/mctlhq/mctl-web/compare/7.5.6...7.6.0) (2026-10-14)


### Features

* **forms:** success state, accepted-only status, Turnstile, styles ([79ab247](https://github.com/mctlhq/mctl-web/commit/79ab247e54713a6958c8c83215fb2d364fce0bbb))
* **forms:** success state, accepted-only status, Turnstile, styles ([8afad47](https://github.com/mctlhq/mctl-web/commit/8afad47c0f4333756253d0481fdb5ee8963d14ef))
* **worker:** welcome email redesign and provider status ([544ebad](https://github.com/mctlhq/mctl-web/commit/544ebad678e8a8b65c21f9d756378c37ecf748c7))
* **worker:** welcome email redesign and provider status ([4a26913](https://github.com/mctlhq/mctl-web/commit/4a26913d34b34be6f5c287003aacb105eecdbe42))


### Bug Fixes

* **content:** align site copy with verified platform behavior ([369179a](https://github.com/mctlhq/mctl-web/commit/369179a2f284c032fec265e15084730059b71296))
* **content:** align site copy with verified platform behavior (onboarding review A1) ([1963ae6](https://github.com/mctlhq/mctl-web/commit/1963ae6182384bf6ecc6ca00f4890bad84428567))
* **content:** drop self-service MCTL account sign-in claims ([0727ec7](https://github.com/mctlhq/mctl-web/commit/0727ec71b0a2a7d3cbb2415b78c300d5651f7de0))
* **forms:** modal contact link, verification copy, banner lifecycle ([eaa2617](https://github.com/mctlhq/mctl-web/commit/eaa2617a0ba53e842e6c19c1b38a42debb0889b2))
* **forms:** verification line defers to the notice and self-clears ([d9968a5](https://github.com/mctlhq/mctl-web/commit/d9968a5cb9e4ec842ab276f2d4f3102f18efa16e))
* **worker:** Outlook card width, drop dead email status arm ([5411bd4](https://github.com/mctlhq/mctl-web/commit/5411bd455f12ccb090aa214a4ae504cf26ca0b7e))


### Documentation

* add site onboarding review and claims register ([484d6ab](https://github.com/mctlhq/mctl-web/commit/484d6aba5fcbc6cb946e6f2bd114c91559c40864))

## [7.5.6](https://github.com/mctlhq/mctl-web/compare/7.5.5...7.5.6) (2026-10-10)


### Bug Fixes

* **worker:** stop handing GitHub tokens to docs and MCP clients ([c2750f1](https://github.com/mctlhq/mctl-web/commit/c2750f13a8f2ac638ac8df82dabab43d3af2af5e))
* **worker:** stop handing GitHub tokens to docs and MCP clients ([a076534](https://github.com/mctlhq/mctl-web/commit/a07653439154ac4ff3f2b5a8e123d15d122f5233))

## [7.5.5](https://github.com/mctlhq/mctl-web/compare/7.5.4...7.5.5) (2026-10-07)


### Bug Fixes

* **deps:** bump shell-quote to 1.12.0 for CVE-2026-102422 ([047f7e7](https://github.com/mctlhq/mctl-web/commit/047f7e7b6104d2a8f6447389d9f3e73541c5cce5))
* **deps:** bump shell-quote to 1.12.0 for CVE-2026-102422 ([f8db9ac](https://github.com/mctlhq/mctl-web/commit/f8db9ac947b954aeef4352e525157d5ffa3e631e))
* **worker:** retire the unused mcp and tg-mcp login flows ([36a170e](https://github.com/mctlhq/mctl-web/commit/36a170e59bfc692b83e72c404692c863c0f6ac2a))
* **worker:** retire the unused mcp and tg-mcp login flows ([aedc909](https://github.com/mctlhq/mctl-web/commit/aedc909a4e1f2c5596c011180c59f453ae9dc88e))

## [7.5.4](https://github.com/mctlhq/mctl-web/compare/7.5.3...7.5.4) (2026-10-06)


### Bug Fixes

* **deps:** update svgo and other dependencies trivy flags ([5ca46c9](https://github.com/mctlhq/mctl-web/commit/5ca46c94036753c6624b66018a7fe06c2a293f04))
* **deps:** update svgo to clear CVE-2026-84370 ([cd6176e](https://github.com/mctlhq/mctl-web/commit/cd6176e12a563be97f76ec618dde999406adec26)), closes [#119](https://github.com/mctlhq/mctl-web/issues/119)
* **deps:** update the other dependencies trivy flags ([c98dad0](https://github.com/mctlhq/mctl-web/commit/c98dad08b7b0dc4d5125c55d1f25c51cd2617117))
* stop the indexing losses Search Console reports for mctl.ai ([d6153ee](https://github.com/mctlhq/mctl-web/commit/d6153ee1eba0fc7c42eac4473c1cf6f5a8eaed86))
* stop the indexing losses Search Console reports for mctl.ai ([ed6373a](https://github.com/mctlhq/mctl-web/commit/ed6373ab23de1260823f2665fac7e3cffac2f337))


### Documentation

* README describes the 404 behaviour, not the SPA fallback ([f06ca63](https://github.com/mctlhq/mctl-web/commit/f06ca638e8363f913491d3429d929b88a10fd02c))

## [7.5.3](https://github.com/mctlhq/mctl-web/compare/7.5.2...7.5.3) (2026-09-04)


### Bug Fixes

* **ci:** stop grep -qv inverting the build decision, and keep paths literal ([3ec4c68](https://github.com/mctlhq/mctl-web/commit/3ec4c68647c4b1ca66fbe779ae41307dd2de3db4))
* **release:** open release PRs with an App token, not GITHUB_TOKEN ([1a1b118](https://github.com/mctlhq/mctl-web/commit/1a1b118c75bdf95ab7fcce275cbf15728b93db9a))
* **release:** open release PRs with an App token, not GITHUB_TOKEN ([ac28403](https://github.com/mctlhq/mctl-web/commit/ac28403b430d62cd00d2705a19030634ebfae27a))
* resolve QA findings on homepage ([b6e46a2](https://github.com/mctlhq/mctl-web/commit/b6e46a29d468bf1175f28a7700658706e952906d))
* **worker:** allowlist Sec-Fetch-Site before it reaches the rate-limit key ([90c726e](https://github.com/mctlhq/mctl-web/commit/90c726ecfcc69cb7ab4410765e608dc158d730ba))
* **worker:** bucket the rate limiter by request initiator, not just method ([3f20adb](https://github.com/mctlhq/mctl-web/commit/3f20adb5202e044498a3709019597ee92e7c3aac))
* **worker:** key the rate limiter by method as well as path ([5e0cf58](https://github.com/mctlhq/mctl-web/commit/5e0cf589ff0557fc189b42c5f5342ff594f4f731))


### Documentation

* merge commits, not squash, in CONTRIBUTING ([0376686](https://github.com/mctlhq/mctl-web/commit/0376686ee669e696892e7e6aa46d9fc0b4d639d9))
* merge commits, not squash, in CONTRIBUTING ([00b66ca](https://github.com/mctlhq/mctl-web/commit/00b66ca062bd8b8f4898c2d8f7dba53dc433eb0d))
* **worker:** split the rateBucket comment, and drop a claim it contradicted ([0544543](https://github.com/mctlhq/mctl-web/commit/05445431b7995d22382e76b63dd1c305178ec8f9))


### Dependencies

* bump sass from 1.102.0 to 1.103.1 ([0534e9c](https://github.com/mctlhq/mctl-web/commit/0534e9c812e5d0d7878446dadb64dd26b0b0f4c9))
* bump vite-svg-loader from 5.1.1 to 5.1.2 ([fc57f07](https://github.com/mctlhq/mctl-web/commit/fc57f07b63c03d34f212f1f2bc93662bc7cd66b1))
* bump vue-router from 5.2.0 to 5.3.0 ([9e64935](https://github.com/mctlhq/mctl-web/commit/9e6493575125b0bc5d07ff2cfc35d93ab3fb1c28))
* bump wrangler from 4.123.0 to 4.127.1 ([83843e2](https://github.com/mctlhq/mctl-web/commit/83843e2640f0aa91d1b166db7205316b942241e8))

## [7.5.2](https://github.com/mctlhq/mctl-web/compare/7.5.1...7.5.2) (2026-09-01)


### Bug Fixes

* restore GITOPS_TOKEN and update docs ([7506d09](https://github.com/mctlhq/mctl-web/commit/7506d09b565d887d5028bf06161cfa4032ab2e12))
* **turnstile-worker:** a superseded availability check must write nothing ([a787d4a](https://github.com/mctlhq/mctl-web/commit/a787d4ac1b271047f5ddbe065d48225303736f2d))
* **turnstile-worker:** clear the pending debounce before a direct availability check ([95dd1c8](https://github.com/mctlhq/mctl-web/commit/95dd1c8a5dcdf35a9edd9eca06773c27cedaaf36))
* **turnstile-worker:** exempt the shim from the rate limit, and surface 400 wrong-format ([4f5e5f9](https://github.com/mctlhq/mctl-web/commit/4f5e5f9a846671fa520976ee48a9f0063c47da72))
