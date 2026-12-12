# Conformance cases

`1.0/` is the OpenUI spec's conformance suite (`spec/fixtures/1.0`: the test library and all 59
cases), copied unchanged from [thesysdev/openui](https://github.com/thesysdev/openui) at commit
`d347e541969ff2757e9f699977e5177bbfa3eb97` (the `@openuidev/react-ui@0.20.3` release, which ships
`@openuidev/lang-core@1.3.0`). MIT License, Copyright (c) Thesys Inc.

- `test/spec-programs.test.ts` runs every case (level 1: grammar, entry, streaming, evaluation,
  errors, editing, state) through `createXRRenderer`: chunks are streamed into it, edit replies go
  through `renderer.edit()`, and the drawn tree, errors, unresolved names, orphans and state are
  compared with `expected.json`. The one validation case runs through lang-core's `validate`.
- `test/conformance.test.ts` runs the 12 interaction cases (level 2) twice: with react-lang's
  test Form/Input/Button and with this package's real ones.
