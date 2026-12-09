# admin-ui <img src="https://raw.githubusercontent.com/vitoriape/lostlibrary-toolkit/main/packages/admin-ui/assets/project-icon.svg" width="48" height="48" align="right" alt="LostLibrary Toolkit"/>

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
`@lostlibrary/admin-ui`; GitHub Packages publishes the same API under your personal
account as `@vitoriape/admin-ui`. Requires Node.js 24 for tooling and Node packages.

## Install

Authenticate to GitHub Packages and map `@vitoriape` to `https://npm.pkg.github.com`.
Keep existing import names through an npm alias:

```sh
npm install "@lostlibrary/admin-ui@npm:@vitoriape/admin-ui@1.0.1"
```

A release `.tgz` can also be installed directly without registry authentication.

## Usage

```javascript
import {createDataTable} from '@lostlibrary/admin-ui';
const container = document.querySelector('#records');
const table = createDataTable(container,{label:'Stores',pageSize:10,
  columns:[{key:'id',label:'Code'},{key:'name',label:'Name'}],
  rows:[{id:'001',name:'Loja A'}]});
// Later: table.setRows(newRows); table.destroy();
```

## API

| Export | Contract |
| --- | --- |
| `filterRows / paginate` | Explicit-field accent-insensitive search and clamped pagination. |
| `createDataTable` | Text-only cell rendering, search, sortable headers, page controls and setRows/destroy lifecycle. |
| `createTabs` | ARIA tabs/panels with arrow, Home and End navigation and managed focus. |
| `createField` | Associated label, input callback and accessible validation error. |
| `createPermissionTree` | Nested checkbox groups with mixed state and locked leaf preservation. |

Full signatures are in [index.d.ts](src/index.d.ts).

## Validation And Limits

Requires a browser DOM only when creating controls; importing the module is safe in Node. No CSS framework is included. Values/formatters are rendered as text rather than HTML. Permission checkboxes are presentation controls, not an authorization boundary; validate access on the server. destroy removes only the component root. UI tests use JSDOM, not a claim of assistive-technology certification.

Contract tests cover normal results, invalid inputs and failure paths. Package
archives are installed in an isolated consumer before publication. Windows and VM
adapters are tested with fixtures; publication does not modify consumer projects.

[License](LICENSE) · [Notice](NOTICE)
