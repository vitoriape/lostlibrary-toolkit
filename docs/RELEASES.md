# Releases e distribuição <img src="../assets/project-icon.svg" width="48" height="48" align="right" alt="LostLibrary Toolkit"/>

![Project](https://img.shields.io/badge/project-lostlibrary--toolkit-475569?style=flat-square&logo=github&logoColor=white)

<details>
<summary><strong>☰ Index</strong></summary>

- [About](#about)
- [Preparar uma versão](#preparar-uma-versão)
- [Publicar no GitHub](#publicar-no-github)
- [Downloads de release](#downloads-de-release)
- [Publicar pacote](#publicar-pacote)

</details>

## About

A [política de versões](../CHANGELOG.md#versioning) é a referência única. Este guia descreve o processo.

## Preparar uma versão

1. Defina se muda o toolkit, um pacote ou ambos.
2. Atualize o `package.json` correspondente e seu changelog com a data em São Paulo.
3. Atualize o lockfile com `npm install --package-lock-only --ignore-scripts`.
4. Execute `npm run check`, `npm run example:all` e `npm run pack:all`.
5. Rode `npm run verify:all` para instalar o tarball num consumidor temporário e validar a exportação pública.
6. Faça commit no padrão `feat:`, `fix:` ou `docs:`.

## Publicar no GitHub

Envie commits à branch `main` e confira a CI. Se a entrega pedir um release, crie a tag correspondente e descreva somente o comportamento entregue, com link para o changelog. Não recrie tags publicadas.

## Downloads de release

O release do toolkit distribui os tarballs instaláveis dos pacotes, um ZIP do toolkit
e `SHA256SUMS`. As tags do toolkit e do pacote apontam para o commit revisado.
O consumidor baixa o tarball e o instala com npm; isso não exige publicar no
registry GitHub Packages nem alterar o escopo `@lostlibrary`.

## Publicar pacote

O workflow **Publish GitHub Packages**, executado manualmente em `main`, valida o
repositório, testa o tarball e publica as versões ainda ausentes de `@vitoriape/<nome>` no registry
`https://npm.pkg.github.com`. Usa `GITHUB_TOKEN` com `packages: write`; não precisa
de um token pessoal nos secrets. A publicação foi autorizada para este repositório.

`npm run prepare:github-package` prepara uma cópia em `artifacts/github-packages/<nome>`,
com o nome do namespace pessoal e os metadados de publicação. A origem permanece
`@lostlibrary/<nome>`, com `private: true`, para preservar os downloads e
imports existentes. Nenhum consumidor é alterado automaticamente.

O número da versão publicada corresponde à versão do pacote, não à do toolkit.
Para republicar alterações, incremente a versão do pacote e seu changelog;
versões já publicadas não devem ser substituídas. A visibilidade do pacote é
controlada em suas configurações no GitHub, separadamente da visibilidade do repo.

O workflow verifica todos os aliases após publicar, instalando-os em um consumidor isolado. Uma versão já existente é preservada; incremente a versão do pacote antes de distribuir alterações.
