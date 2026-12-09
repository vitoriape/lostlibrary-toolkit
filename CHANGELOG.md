# Changelog <img src="assets/project-icon.svg" width="48" height="48" align="right" alt="LostLibrary Toolkit"/>

![Project](https://img.shields.io/badge/project-lostlibrary--toolkit-475569?style=flat-square&logo=github&logoColor=white)


<details>
<summary><strong>☰ Index</strong></summary>

- [[1.1.1] - 2026-12-07](#111---2026-12-07)
- [About](#about)
- [[Unreleased]](#unreleased)
- [[1.1.0] - 2026-12-07](#110---2026-12-07)
- [[1.0.3] - 2026-12-07](#103---2026-12-07)
- [[1.0.2] - 2026-12-01](#102---2026-12-01)
- [[1.0.1] - 2026-12-01](#101---2026-12-01)
- [[1.0.0] - 2026-12-01](#100---2026-12-01)
- [Versioning](#versioning)

</details>

## [1.1.1] - 2026-12-07

- Identidade visual com símbolo de código, cabeçalhos com dimensões fixas e imagens absolutas compatíveis com as páginas do GitHub Packages.

## About

Histórico do toolkit. As versões dos pacotes constam em seus próprios changelogs.

## [Unreleased]

## [1.1.0] - 2026-12-07

### Added

- Implementa import-kit, data-quality, access-core, finance-files, admin-ui, windows-profile e vm-lab v1.0.0 com APIs independentes, tipos TypeScript, exemplos e testes de contrato.
- Valida todos os tarballs em consumidor isolado e os contratos de tipos; inclui testes DOM de acessibilidade/interação.
- Publica os oito pacotes por workflow manual, preservando versões imutáveis e verificando instalação/aliases no registry.

### Documentation

- Atualiza catálogo, contratos, distribuição e limites: sem migrações automáticas, sem alegação de homologação bancária ou execução real em estações/VMs nos testes.

Sem alterações pendentes.

## [1.0.3] - 2026-12-07

### Added

- Publicação manual no GitHub Packages como `@vitoriape/br-documents`, preservando o tarball `@lostlibrary/br-documents` e seus imports por alias npm.
- Workflow autenticado com GITHUB_TOKEN, validação do pacote e documentação de instalação.


## [1.0.2] - 2026-12-01

### Changed

- Distribuição pública com metadados genéricos e configuração portátil.
- Pacote instalável e documentação atualizados.

## [1.0.1] - 2026-12-01

### Changed

- Documentação independente das aplicações consumidoras, mantendo os avisos de copyright e a licença MIT.
- Prepara arquivos instaláveis e checksums para distribuição em releases do GitHub.

## [1.0.0] - 2026-12-01

### Added

- Estrutura privada de monorepo com npm workspaces, Node.js 24 e validação de metadados.
- Pacote `@lostlibrary/br-documents` v1.0.0 com validação de CPF/CNPJ numérico e alfanumérico, normalização, detecção e máscaras progressivas.
- Declarações TypeScript, testes, exemplo executável e empacotamento local.
- Identidade visual original, templates de pacote e tarefas do VS Code.
- Guias de arquitetura, desenvolvimento, consumo, contribuição, releases e roadmap.
- CI para Linux e Windows; nenhuma publicação automática em registry.

## Versioning

Use `MAJOR.MINOR.PATCH`: mudanças incompatíveis incrementam MAJOR, funcionalidades compatíveis incrementam MINOR e correções/documentação incrementam PATCH.

A versão raiz identifica o toolkit e seus recursos. Cada pacote possui versão própria, sincronizada com seu `package.json`, changelog e lockfile. Não aumente todos os pacotes quando apenas um mudar.

Antes de uma versão, atualize metadados e histórico, rode `npm run check` e teste o tarball. Commits usam o padrão convencional em português. Tags opcionais são imutáveis: `v1.0.0` para o toolkit e `br-documents-v1.0.0` para o pacote.

Datas de publicação usam `America/Sao_Paulo`. Criar commit, tag, release no GitHub e publicar em registry são operações distintas; não há publicação automática.
