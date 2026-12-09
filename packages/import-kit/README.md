# import-kit <img src="https://raw.githubusercontent.com/vitoriape/lostlibrary-toolkit/main/packages/import-kit/assets/project-icon.svg" width="48" height="48" align="right" alt="LostLibrary Toolkit"/>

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
`@lostlibrary/import-kit`; GitHub Packages publishes the same API under your personal
account as `@vitoriape/import-kit`. Requires Node.js 24 for tooling and Node packages.

## Install

Authenticate to GitHub Packages and map `@vitoriape` to `https://npm.pkg.github.com`.
Keep existing import names through an npm alias:

```sh
npm install "@lostlibrary/import-kit@npm:@vitoriape/import-kit@1.0.1"
```

A release `.tgz` can also be installed directly without registry authentication.

## Usage

```javascript
import {parseCsv, previewImport, planImport} from '@lostlibrary/import-kit';
const source = parseCsv('ID;Nome\n001;Loja A\n', {delimiter:';'});
const preview = previewImport(source, {mapping:{id:'ID',name:'Nome'},keys:'id',required:['name']});
const plan = planImport([], preview.rows, {keys:'id'});
console.log(plan[0].kind); // insert
```

## API

| Export | Contract |
| --- | --- |
| `parseCsv` | Strict quoted CSV/CRLF parsing; explicit delimiter; strings preserve leading zeros. |
| `previewImport` | Maps and normalizes fields, isolates invalid rows and excludes every member of a duplicate-key group. |
| `planImport` | Returns insert/update/unchanged decisions and fingerprints without writing a database. |
| `fingerprint` | SHA-256 of canonical finite JSON values; object key order does not change the digest. |

Full signatures are in [index.d.ts](src/index.d.ts).

## Validation And Limits

CSV is text input, not an XLSX reader. CSV rows and field values are preserved rather than inferred as numbers. Duplicate groups are excluded in full; resolve them before planning. Plans merge supplied fields over the existing record, preserving unmapped columns. Plans do not execute SQL, acquire locks, take backups or provide database transactions. Use supported finite JSON values and explicit keys. Default limits: 100,000 data rows and 10,000,000 input characters.

Contract tests cover normal results, invalid inputs and failure paths. Package
archives are installed in an isolated consumer before publication. Windows and VM
adapters are tested with fixtures; publication does not modify consumer projects.

[License](LICENSE) · [Notice](NOTICE)
