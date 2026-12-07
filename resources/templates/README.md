# Templates de pacote <img src="https://raw.githubusercontent.com/vitoriape/lostlibrary-toolkit/main/assets/lostlibrary-symbol.svg" width="48" height="48" align="right" alt="LostLibrary"/>

![Project](https://img.shields.io/badge/project-lostlibrary--toolkit-475569?style=flat-square&logo=github&logoColor=white)

## About

Os arquivos em [package/](package/) são modelos ESM, não um workspace implementado.

1. Crie `packages/<nome>`.
2. Copie os arquivos removendo o sufixo `.tmpl`.
3. Substitua `__PACKAGE_NAME__` e `__DESCRIPTION__`.
4. Implemente a API e testes; adicione LICENSE, NOTICE, changelog e documentação.
5. Atualize lockfile e catálogo conforme [Criar um pacote](../../docs/CRIAR-PACOTE.md).

Não publique os placeholders. Os templates mantêm `private: true`; distribuição em registry é uma decisão explícita.
