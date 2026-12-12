# Conformance cases

`1.0/` holds the interaction cases from the OpenUI spec (`spec/fixtures/1.0`, every case with an
`interactions.json`) and the test library they use, copied unchanged from
[thesysdev/openui](https://github.com/thesysdev/openui) at commit
`d347e541969ff2757e9f699977e5177bbfa3eb97` (the `@openuidev/react-ui@0.20.3` release, which ships
`@openuidev/lang-core@1.3.0`). MIT License, Copyright (c) Thesys Inc.

`test/conformance.test.ts` runs them through `createXRRenderer`, with the same steps and checks as
lang-core's `conformance.interactions.test.ts` and react-lang's version of it.
