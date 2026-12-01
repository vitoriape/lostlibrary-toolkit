# Releases e distribuição <img src="../assets/lostlibrary-symbol.svg" height="48" align="right" alt="LostLibrary Toolkit"/>

![Project](https://img.shields.io/badge/project-lostlibrary--toolkit-475569?style=flat-square&logo=github&logoColor=white)

## About

A [política de versões](../CHANGELOG.md#versioning) é a referência única. Este guia descreve o processo.

## Preparar uma versão

1. Defina se muda o toolkit, um pacote ou ambos.
2. Atualize o `package.json` correspondente e seu changelog com a data em São Paulo.
3. Atualize o lockfile com `npm install --package-lock-only --ignore-scripts`.
4. Execute `npm run check`, o exemplo e o empacotamento.
5. Rode `npm run verify:package` para instalar o tarball num consumidor temporário e validar a exportação pública.
6. Faça commit no padrão `feat:`, `fix:` ou `docs:`.

## Publicar no GitHub

Envie commits à branch `main` e confira a CI. Se a entrega pedir um release, crie a tag correspondente e descreva somente o comportamento entregue, com link para o changelog. Não recrie tags publicadas.

## Downloads de release

O release do toolkit distribui o tarball instalável do pacote, um ZIP do toolkit
e `SHA256SUMS`. As tags do toolkit e do pacote apontam para o commit revisado.
O consumidor baixa o tarball e o instala com npm; isso não exige publicar no
registry GitHub Packages nem alterar o escopo `@lostlibrary`.

## Publicar pacote

O pacote está com `private: true`. Para usar um registry, confirme destino, visibilidade, escopo, credenciais e política de versões; então prepare explicitamente a publicação. Não remova essa marcação só para instalar um tarball.

Nenhum workflow deste repositório executa `npm publish`, cria releases ou recebe credenciais de registry.
