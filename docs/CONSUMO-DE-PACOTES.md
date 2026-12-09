# Consumo de pacotes <img src="../assets/project-icon.svg" width="48" height="48" align="right" alt="LostLibrary Toolkit"/>

![Project](https://img.shields.io/badge/project-lostlibrary--toolkit-475569?style=flat-square&logo=github&logoColor=white)

<details>
<summary><strong>☰ Index</strong></summary>

- [About](#about)
- [Gerar](#gerar)
- [Instalar](#instalar)
- [Integrar](#integrar)
- [Distribuição no GitHub](#distribuição-no-github)
- [GitHub Packages](#github-packages)

</details>

## About

O toolkit inteiro não deve ser instalado como dependência. Escolha um pacote; há distribuição por tarball e GitHub Packages.

## Gerar

Na raiz do repositório:

```powershell
npm ci --ignore-scripts
npm run check
npm run pack:documents
```

O arquivo gerado é `artifacts/lostlibrary-br-documents-1.0.2.tgz`.

## Instalar

No projeto consumidor, ajuste o caminho para o arquivo local:

```powershell
npm install --save-exact "C:/caminho/lostlibrary-br-documents-1.0.2.tgz"
```

```javascript
import {validateDocument, formatDocument} from '@lostlibrary/br-documents';

validateDocument('12ABC34501DE35'); // true
formatDocument('12ABC34501DE35');   // '12.ABC.345/01DE-35'
```

A referência `file:` gravada pelo npm precisa continuar acessível para instalações futuras. Antes de adotar isso em produção, mantenha o artefato num local acessível à equipe ou defina o registry privado; não dependa de um caminho particular de uma estação.

## Integrar

- Mantenha documentos como strings para preservar zeros.
- Use máscaras para apresentação e valide separadamente antes de persistir.
- Preserve mensagens e regras específicas da aplicação.
- Compare a implementação existente com o pacote antes de removê-la.
- Teste o consumidor após instalar o tarball; passar nos testes do toolkit não conclui a migração.

O pacote usa JavaScript ESM, não acessa DOM e não fornece adaptador automático de eventos/cursor. Bundlers modernos podem consumir seu código puro; o runtime Node declarado e testado é 24.

## Distribuição no GitHub

Baixe `lostlibrary-br-documents-1.0.2.tgz` e `SHA256SUMS` no
[release v1.0.2](https://github.com/vitoriape/lostlibrary-toolkit/releases/tag/v1.0.2).
Confira o checksum e instale o tarball com npm conforme o exemplo acima.
O nome permanece `@lostlibrary/br-documents`; o pacote não é publicado no npm
público nem no registry GitHub Packages.

## GitHub Packages

Configure `@vitoriape:registry=https://npm.pkg.github.com` no `.npmrc` do consumidor
e autentique com `npm login --scope=@vitoriape --auth-type=legacy --registry=https://npm.pkg.github.com`.
Use um token com `read:packages`; não o salve no Git.

```powershell
npm install "@lostlibrary/br-documents@npm:@vitoriape/br-documents@1.0.2"
```

O alias mantém `import ... from '@lostlibrary/br-documents'`. Também é possível
instalar `@vitoriape/br-documents@1.0.2` diretamente e usar esse nome nos imports.
Nenhum projeto consumidor é alterado por este processo.
