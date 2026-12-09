# windows-profile <img src="https://raw.githubusercontent.com/vitoriape/lostlibrary-toolkit/main/packages/windows-profile/assets/project-icon.svg" width="48" height="48" align="right" alt="LostLibrary Toolkit"/>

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
`@lostlibrary/windows-profile`; GitHub Packages publishes the same API under your personal
account as `@vitoriape/windows-profile`. Requires Node.js 24 for tooling and Node packages.

## Install

Authenticate to GitHub Packages and map `@vitoriape` to `https://npm.pkg.github.com`.
Keep existing import names through an npm alias:

```sh
npm install "@lostlibrary/windows-profile@npm:@vitoriape/windows-profile@1.0.1"
```

A release `.tgz` can also be installed directly without registry authentication.

## Usage

```javascript
import {runProfile} from '@lostlibrary/windows-profile';
const profile = {schemaVersion:1,name:'Workstation',
  installers:[{id:'Google.Chrome'}],settings:{darkApps:true}};
const report = await runProfile(profile,{}); // dryRun defaults to true
console.log(report.results.map(item=>item.status)); // ['planned','planned']
```

## API

| Export | Contract |
| --- | --- |
| `validateProfile` | Validates schemaVersion 1, unique WinGet package IDs and allowed desktop settings. |
| `planProfile` | Compares desired apps/settings with supplied inventory; returns only differences. |
| `runProfile` | Dry-run by default; explicit adapter execution reports applied/pending/failed/skipped/cancelled. |

Full signatures are in [index.d.ts](src/index.d.ts).

## Validation And Limits

Allowed settings are darkApps, darkSystem, accentColor (#RRGGBB) and taskbarSearch (hidden/icon/box). Installer entries contain id, optional version and user/machine scope. No scripts, URLs or registry paths are accepted. The library provides a planner and execution contract; a trusted host adapter must implement install/configure and verify results. It does not run winget, change Windows settings or elevate privileges itself. Only verified:true is reported as applied.

Contract tests cover normal results, invalid inputs and failure paths. Package
archives are installed in an isolated consumer before publication. Windows and VM
adapters are tested with fixtures; publication does not modify consumer projects.

[License](LICENSE) · [Notice](NOTICE)
