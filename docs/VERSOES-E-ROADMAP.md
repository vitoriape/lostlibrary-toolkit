# Versões e roadmap <img src="../assets/lostlibrary-symbol.svg" height="48" align="right" alt="LostLibrary Toolkit"/>

![Project](https://img.shields.io/badge/project-lostlibrary--toolkit-475569?style=flat-square&logo=github&logoColor=white)

## About

**Versão atual:** toolkit v1.0.0, preparado em 01/12/2026. A disponibilização no GitHub é separada da publicação de pacotes em registry.

## Entregue

- [x] Monorepo privado com npm workspaces e Node.js 24.
- [x] `br-documents` v1.0.0: CPF/CNPJ, inclusive alfanumérico.
- [x] Testes, tipos, exemplo e empacotamento em tarball.
- [x] Guias, catálogo, identidade visual e templates.
- [x] CI configurada para Linux e Windows.
- [x] Histórico e política de versões.

## Próximos passos

- [ ] Integrar o primeiro consumidor sem alterar o contrato funcional existente.
- [ ] Definir casos reais e API de `import-kit`.
- [ ] Implementar as primeiras regras de `data-quality`.
- [ ] Escolher registry privado e estratégia de autenticação para instalações reproduzíveis.
- [ ] Avaliar `access-core` com testes de equivalência das permissões.
- [ ] Definir contratos próprios para pacotes Python e PowerShell.
- [ ] Avaliar os demais itens do [catálogo](PACOTES.md).

## Fora desta entrega

Nenhuma aplicação consumidora foi migrada automaticamente. Não há publicação em npm, release automático ou homologação bancária.
