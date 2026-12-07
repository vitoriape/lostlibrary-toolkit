# LostLibrary Toolkit <img src="./assets/lostlibrary-symbol.svg" height="48" align="right" alt="LostLibrary Toolkit"/>

![Project](https://img.shields.io/badge/project-lostlibrary--toolkit-475569?style=flat-square&logo=github&logoColor=white)

<details>
<summary><strong>☰ Index</strong></summary>

- [About](#about)
- [Arquitetura](#arquitetura)
- [Pacotes](#pacotes)
- [GitHub Packages](#github-packages)
- [Guia rápido](#guia-rápido)
- [Recursos](#recursos)
- [Documentação](#documentação)
- [Estrutura](#estrutura)
- [Versionamento e histórico](#versionamento-e-histórico)

</details>

## About

Pacotes compartilhados e ferramentas de desenvolvimento para importação de dados, validação, permissões, interfaces e automação.

Este é um monorepo de bibliotecas, não uma aplicação. Cada projeto consumidor instala somente o pacote necessário. O repositório é público; a publicação no GitHub Packages é uma ação manual pelo workflow dedicado.

![Version](https://img.shields.io/badge/version-1.0.3-334155?style=flat-square) ![Node.js](https://img.shields.io/badge/Node.js-24.x-339933?logo=nodedotjs&logoColor=white) ![License](https://img.shields.io/badge/license-MIT-475569?style=flat-square)

## Arquitetura

```mermaid
flowchart LR
    D["Documentação e templates"] --> P["Pacotes independentes"]
    P --> T["Testes e empacotamento"]
    T --> C["Projetos consumidores"]
```

Os pacotes não dependem do banco, login, configuração ou marca dos sistemas consumidores. As regras específicas de cada aplicação permanecem em seus respectivos projetos.

## Pacotes

| Pacote | Finalidade | Situação |
| --- | --- | --- |
| [`@lostlibrary/br-documents`](packages/br-documents/README.md) | CPF/CNPJ, incluindo CNPJ alfanumérico: validação, normalização e máscaras progressivas. | Disponível · v1.0.2 |
| `import-kit` | Prévia, mapeamento, deduplicação e conferência de importações. | Planejado |
| `data-quality` | Verificação de chaves, referências, datas e totais. | Planejado |
| `access-core` | Políticas reutilizáveis de módulos, perfis e empresas. | Planejado |
| `finance-files` | Arquivos bancários, prévia e integridade. | Planejado |
| `admin-ui` | Tabelas, formulários e navegação administrativa. | Planejado |
| `windows-profile` | Perfis de instalação e configuração do Windows. | Planejado |
| `vm-lab` | Operações e diagnóstico de máquinas virtuais. | Planejado |

O [catálogo](docs/PACOTES.md) explica o problema, os consumidores possíveis e os limites de cada ideia. Somente pacotes implementados aparecem em `packages/`.

## GitHub Packages

O pacote npm no GitHub é `@vitoriape/br-documents`, vinculado a este repositório
pessoal. O download da release continua sendo `@lostlibrary/br-documents`.
Para instalar pelo registry e manter os imports existentes, use o alias:

```powershell
npm install "@lostlibrary/br-documents@npm:@vitoriape/br-documents@1.0.2" --registry=https://npm.pkg.github.com
```

O npm registry do GitHub exige autenticação para instalar pacotes. Veja o
[guia de consumo](docs/CONSUMO-DE-PACOTES.md).

## Guia rápido

Requisitos: Node.js 24 e npm 11 ou superior.

```powershell
git clone https://github.com/vitoriape/lostlibrary-toolkit.git
cd lostlibrary-toolkit
npm ci --ignore-scripts
npm run check
npm run example:documents
npm run pack:documents
```

O tarball do pacote é criado em `artifacts/`; a raiz do monorepo não é um pacote instalável.

## Recursos

- [Exemplo executável](resources/examples/documents.mjs) e [fixtures técnicas](resources/fixtures/documents.json).
- [Templates para um novo pacote](resources/templates/README.md).
- [Símbolo](assets/lostlibrary-symbol.svg), [assinatura visual](assets/lostlibrary-wordmark.svg) e [guia de identidade](docs/IDENTIDADE-VISUAL.md).
- [Contribuição](CONTRIBUTING.md) e [segurança](SECURITY.md).

## Documentação

| Guia | Quando consultar |
| --- | --- |
| [Arquitetura](docs/ARQUITETURA.md) | Organização, responsabilidades e dependências. |
| [Catálogo de pacotes](docs/PACOTES.md) | O que existe e o que está planejado. |
| [Desenvolvimento](docs/DESENVOLVIMENTO.md) | Instalação, testes e tarefas locais. |
| [Consumo de pacotes](docs/CONSUMO-DE-PACOTES.md) | Instalar um pacote em outro projeto. |
| [Criar um pacote](docs/CRIAR-PACOTE.md) | Usar os templates e definir uma API. |
| [Versões e roadmap](docs/VERSOES-E-ROADMAP.md) | Entregas, prioridades e pendências. |
| [Releases](docs/RELEASES.md) | Preparar versões e arquivos de distribuição. |
| [Identidade visual](docs/IDENTIDADE-VISUAL.md) | Nome, cores e aplicação dos recursos. |

## Estrutura

```text
lostlibrary-toolkit/
├── .github/                 # CI do projeto
├── assets/                  # Identidade visual original
├── docs/                    # Guias e roadmap
├── packages/
│   └── br-documents/        # Primeiro pacote independente
├── resources/
│   ├── examples/            # Exemplos executáveis
│   ├── fixtures/            # Dados técnicos de teste
│   └── templates/           # Modelos para novos pacotes
├── scripts/                 # Conferência e empacotamento
└── CHANGELOG.md             # Histórico e política de versões
```

## Versionamento e histórico

**Versão atual: v1.0.2 · 01/12/2026.** Consulte o [changelog](CHANGELOG.md) e a [política de versionamento](CHANGELOG.md#versioning). O release do toolkit inclui o pacote instalável em `.tgz` e seus checksums; não há publicação em registry.

O núcleo de documentos inclui código licenciado sob MIT. A atribuição está no [NOTICE](packages/br-documents/NOTICE) do pacote. Não são incluídos dados, bancos ou credenciais dos projetos de origem.
