# finance-files <img src="https://raw.githubusercontent.com/vitoriape/lostlibrary-toolkit/main/packages/finance-files/assets/project-icon.svg" width="48" height="48" align="right" alt="LostLibrary Toolkit"/>

![Project](https://img.shields.io/badge/project-lostlibrary--toolkit-475569?style=flat-square&logo=github&logoColor=white) ![Version](https://img.shields.io/badge/version-1.0.1-334155?style=flat-square)


<details>
<summary><strong>☰ Index</strong></summary>

- [About](#about)
- [Install](#install)
- [Usage](#usage)
- [API](#api)
- [Validation And Limits](#validation-and-limits)

</details>

## About

Independent ESM library with no runtime dependencies. The source/release name is
`@lostlibrary/finance-files`; GitHub Packages publishes the same API under your personal
account as `@vitoriape/finance-files`. Requires Node.js 24 for tooling and Node packages.

## Install

Authenticate to GitHub Packages and map `@vitoriape` to `https://npm.pkg.github.com`.
Keep existing import names through an npm alias:

```sh
npm install "@lostlibrary/finance-files@npm:@vitoriape/finance-files@1.0.1"
```

A release `.tgz` can also be installed directly without registry authentication.

## Usage

```javascript
import {defineLayout,createFile,verifyChecksum} from '@lostlibrary/finance-files';
const layout = defineLayout(12,[{name:'id',offset:0,length:4,type:'digits'},
  {name:'amount',offset:4,length:8,type:'money'}]);
const file = createFile([{id:'1',amount:'12.34'}],layout,
  {idField:'id',amountField:'amount',expectedTotal:'12.34'});
console.log(verifyChecksum(file.text,file.sha256)); // true
```

## API

| Export | Contract |
| --- | --- |
| `defineLayout` | Validated record width and non-overlapping zero-based field offsets. |
| `encodeRecord / decodeRecord` | Printable ASCII text, digit strings and two-decimal nonnegative money. |
| `reconcile` | Rejects duplicate identities and verifies an optional exact control total. |
| `createFile` | Builds CRLF-terminated records with count, total minor units and SHA-256. |
| `verifyChecksum` | Checks content against a SHA-256 digest. |

Full signatures are in [index.d.ts](src/index.d.ts).

## Validation And Limits

This release implements a generic fixed-width codec, not a bank-approved CNAB/Itaú adapter. Supply a reviewed layout and bank-specific record semantics before banking use. It rejects overflow, non-ASCII characters, negative values and excess decimal precision instead of truncating or transliterating. It does not generate boletos or send files to banks.

Contract tests cover normal results, invalid inputs and failure paths. Package
archives are installed in an isolated consumer before publication. Windows and VM
adapters are tested with fixtures; publication does not modify consumer projects.

[License](LICENSE) · [Notice](NOTICE)
