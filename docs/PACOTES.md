# Catálogo de pacotes <img src="../assets/lostlibrary-symbol.svg" height="48" align="right" alt="LostLibrary Toolkit"/>

![Project](https://img.shields.io/badge/project-lostlibrary--toolkit-475569?style=flat-square&logo=github&logoColor=white)

## About

O catálogo distingue implementação disponível de ideias. Nenhum projeto consumidor foi modificado ou migrado nesta criação.

## Disponível

### br-documents

- **Problema:** regras e máscaras de CPF/CNPJ repetidas entre sistemas.
- **Entrega:** validação matemática, normalização, máscaras progressivas e tipos.
- **Consumidores candidatos:** Formulários e cargas com documentos brasileiros.
- **Limites:** não consulta situação cadastral, não comprova titularidade e não garante compatibilidade de um layout bancário.
- **Uso:** [API e exemplos](../packages/br-documents/README.md).

## Planejados

| Pacote | Problema e recursos propostos | Projetos candidatos |
| --- | --- | --- |
| `import-kit` | Inspeção, mapeamento, prévia, deduplicação, idempotência e conferência. O adaptador controla transação/backup. | Importações de CRM e pipelines de dados. |
| `data-quality` | Regras de chaves, referências, datas, totais e relatório de divergências. | Engenharia de dados, dbt e cargas de sistemas. |
| `access-core` | Decisões puras de acesso por módulo, perfil, empresa e ação. Autenticação e banco ficam fora. | Sistemas administrativos internos. |
| `finance-files` | Validação, prévia, geração de arquivos e checksums, com adaptadores por banco/layout. | Faturamento e integrações bancárias. |
| `admin-ui` | Componentes de tabela, paginação, abas e árvore de permissões com contratos acessíveis. | Módulos administrativos. |
| `windows-profile` | Manifestos de instaladores/configuração e relatório de execução. | Tinnos e preparação de estações. |
| `vm-lab` | Estado de VM, transferência explícita, screenshots e diagnóstico. | AtlantisVM e homologação Windows. |

## Prioridades

1. Validar `br-documents` em um consumidor real.
2. Definir o contrato de `import-kit` com dois exemplos de importação.
3. Implementar `data-quality` junto às primeiras regras compartilhadas.
4. Extrair os demais somente quando houver necessidade concreta e testes que preservem o comportamento de origem.

O código das aplicações existentes continua sendo a referência operacional até que cada migração seja realizada e validada.
