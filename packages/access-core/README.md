# access-core <img src="https://raw.githubusercontent.com/vitoriape/lostlibrary-toolkit/main/packages/access-core/assets/project-icon.svg" width="48" height="48" align="right" alt="LostLibrary Toolkit"/>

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
`@lostlibrary/access-core`; GitHub Packages publishes the same API under your personal
account as `@vitoriape/access-core`. Requires Node.js 24 for tooling and Node packages.

## Install

Authenticate to GitHub Packages and map `@vitoriape` to `https://npm.pkg.github.com`.
Keep existing import names through an npm alias:

```sh
npm install "@lostlibrary/access-core@npm:@vitoriape/access-core@1.0.1"
```

A release `.tgz` can also be installed directly without registry authentication.

## Usage

```javascript
import {hasAccess} from '@lostlibrary/access-core';
const user = {active:true,grants:[{module:'finance',actions:['read'],companies:['A']}]};
console.log(hasAccess(user,{module:'finance',action:'read',company:'A'})); // true
console.log(hasAccess(user,{module:'finance',action:'read',company:'B'})); // false
```

## API

| Export | Contract |
| --- | --- |
| `authorize` | Returns allowed/reason from a trusted active principal, explicit grants and optional denies. |
| `hasAccess` | Boolean authorization convenience wrapper. |
| `filterAccessible` | Filters resources through the same scope decision without modifying input. |

Full signatures are in [index.d.ts](src/index.d.ts).

## Validation And Limits

The server must construct the principal from authenticated data; never trust a client-supplied admin flag. active must be exactly true. Explicit denies take precedence even for admins. Company grants require an explicit company list; a grant without companies covers only company-free requests. Wildcard grants must be explicit. This library does not authenticate users, store grants or replace API enforcement.

Contract tests cover normal results, invalid inputs and failure paths. Package
archives are installed in an isolated consumer before publication. Windows and VM
adapters are tested with fixtures; publication does not modify consumer projects.

[License](LICENSE) · [Notice](NOTICE)
