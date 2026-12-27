# Omni Automation TypeScript Plugin Template

This repository is a starter template for building
[Omni Automation](https://omni-automation.com/) plugins using
[TypeScript](https://www.typescriptlang.org). It implements a "hello world"
plugin for [OmniGraffle](https://www.omnigroup.com/omnigraffle), but it can be
adapted for any application supporting Omni Automation.

## Getting started

[Install Node.js and npm](https://nodejs.org/en/download), then install the
project dependencies:

```sh
npm install
```

Run this command. It will update the output file continuously as source files
are edited:

```sh
npm run dev
```

By default, the output file is placed in directory `dist`. Add this directory as
a ["linked folder"](https://omni-automation.com/plugins/linked-folders.html) to
be able to test the plugin during development.

The entry point of the plugin is in `src/main.ts`. Edit this file or
[import](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import)
other files or libraries to extend the plugin.

## TypeScript Type Definitions

The repository includes type definitions for OmniGraffle, with some fixes to
make them work with
[`tsc`](https://www.typescriptlang.org/docs/handbook/compiler-options.html).

Type definitions can be exported for any application supporting Omni Automation
(see *TypeScript Definitions* in
[TypeScript and Omni Automation](https://omni-automation.com/typescript/index.html)).

## Release

To build the final plugin:

```sh
npm run build
```

This will type-check all code build the plugin file and place it in directory
`dist`.
