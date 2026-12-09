# data-quality <img src="https://raw.githubusercontent.com/vitoriape/lostlibrary-toolkit/main/packages/data-quality/assets/project-icon.svg" width="48" height="48" align="right" alt="LostLibrary Toolkit"/>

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
`@lostlibrary/data-quality`; GitHub Packages publishes the same API under your personal
account as `@vitoriape/data-quality`. Requires Node.js 24 for tooling and Node packages.

## Install

Authenticate to GitHub Packages and map `@vitoriape` to `https://npm.pkg.github.com`.
Keep existing import names through an npm alias:

```sh
npm install "@lostlibrary/data-quality@npm:@vitoriape/data-quality@1.0.1"
```

A release `.tgz` can also be installed directly without registry authentication.

## Usage

```javascript
import {required, unique, totalEquals, validateDataset} from '@lostlibrary/data-quality';
const report = validateDataset([{id:'001',amount:'0.10'},{id:'002',amount:'0.20'}],
  [required('id'),unique('id'),totalEquals('amount','0.30')]);
console.log(report.valid); // true
```

## API

| Export | Contract |
| --- | --- |
| `required / unique` | Missing fields and composite duplicate keys; all duplicate members are reported. |
| `references` | Checks scalar or tuple keys against explicit allowed reference values. |
| `dateRange / dateOrder` | Strict ISO calendar dates and inclusive date bounds/order. |
| `totalEquals / toMinorUnits` | Exact two-decimal totals using bigint, without floating-point rounding. |
| `validateDataset` | Returns row-indexed issues and aggregate validity; never mutates rows. |

Full signatures are in [index.d.ts](src/index.d.ts).

## Validation And Limits

Rows use zero-based indexes; aggregate issues have row=null. Missing optional values are skipped by uniqueness/reference/date rules, so combine required when needed. Money accepts decimal dot notation with at most two places; no locale guessing or rounding. This package validates supplied snapshots and does not query databases or infer business rules.

Contract tests cover normal results, invalid inputs and failure paths. Package
archives are installed in an isolated consumer before publication. Windows and VM
adapters are tested with fixtures; publication does not modify consumer projects.

[License](LICENSE) · [Notice](NOTICE)
