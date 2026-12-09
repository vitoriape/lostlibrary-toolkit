# vm-lab <img src="https://raw.githubusercontent.com/vitoriape/lostlibrary-toolkit/main/packages/vm-lab/assets/project-icon.svg" width="48" height="48" align="right" alt="LostLibrary Toolkit"/>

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
`@lostlibrary/vm-lab`; GitHub Packages publishes the same API under your personal
account as `@vitoriape/vm-lab`. Requires Node.js 24 for tooling and Node packages.

## Install

Authenticate to GitHub Packages and map `@vitoriape` to `https://npm.pkg.github.com`.
Keep existing import names through an npm alias:

```sh
npm install "@lostlibrary/vm-lab@npm:@vitoriape/vm-lab@1.0.1"
```

A release `.tgz` can also be installed directly without registry authentication.

## Usage

```javascript
import {createVirtualBoxClient} from '@lostlibrary/vm-lab';
// A deterministic example adapter: no VirtualBox process is started.
const client = createVirtualBoxClient({execute:async()=>({stdout:'name="Lab"\nVMState="running"\n'})});
console.log((await client.diagnose('Lab')).state); // running
// Real use: createVirtualBoxClient({executable:'/absolute/path/to/VBoxManage'}).
// Only explicit client method calls invoke VBoxManage.
```

## API

| Export | Contract |
| --- | --- |
| `parseMachineInfo` | Parses VBoxManage machine-readable key/value output without evaluating it. |
| `createVirtualBoxClient` | Creates an inert client; supports list, info, diagnose and explicit start/shutdown/screenshot/copyToGuest methods. |

Full signatures are in [index.d.ts](src/index.d.ts).

## Validation And Limits

Requires VirtualBox/VBoxManage for real operations; tests inject a mock executor. Construction does not invoke commands. Uses execFile argument arrays with shell:false, bounded output and a timeout. Screenshots require a running VM and absolute PNG path. Guest copies require Guest Additions, absolute host paths, an absolute guest directory and a password file; raw passwords are never accepted. Copy does not overwrite existing files. Only graceful ACPI shutdown is exposed; there is no forced power-off or VM deletion API. Real VM operations remain environment-dependent.

Contract tests cover normal results, invalid inputs and failure paths. Package
archives are installed in an isolated consumer before publication. Windows and VM
adapters are tested with fixtures; publication does not modify consumer projects.

[License](LICENSE) · [Notice](NOTICE)

Command syntax: [Oracle VirtualBox 7.2 reference](https://docs.oracle.com/en/virtualization/virtualbox/7.2/user/vboxmanage.html).
