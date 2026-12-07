# Catálogo de pacotes <img src="https://raw.githubusercontent.com/vitoriape/lostlibrary-toolkit/main/assets/lostlibrary-symbol.svg" width="48" height="48" align="right" alt="LostLibrary"/>

![Project](https://img.shields.io/badge/project-lostlibrary--toolkit-475569?style=flat-square&logo=github&logoColor=white)

## About

O catálogo distingue implementação disponível de ideias. Nenhum projeto consumidor foi modificado ou migrado nesta criação.

## Implementados

| Pacote | Entrega v1 | Limites |
| --- | --- | --- |
| [br-documents](../packages/br-documents/README.md) | CPF/CNPJ, máscaras e normalização. | Não consulta situação cadastral. |
| [import-kit](../packages/import-kit/README.md) | CSV estrito, mapeamento, prévia, isolamento de duplicatas e plano insert/update/unchanged. | Não lê XLSX nem executa SQL/transações. |
| [data-quality](../packages/data-quality/README.md) | Obrigatoriedade, chaves compostas, referências, datas e totais decimais exatos. | Regras explícitas sobre os dados fornecidos. |
| [access-core](../packages/access-core/README.md) | Autorização por módulo, ação e empresa; deny por padrão e negação explícita prioritária. | Principal precisa ser montado pelo servidor autenticado. |
| [finance-files](../packages/finance-files/README.md) | Layout de largura fixa, registros ASCII, totais e SHA-256. | Sem adaptador bancário homologado ou geração de boletos. |
| [admin-ui](../packages/admin-ui/README.md) | Tabelas com busca/ordenação/paginação, abas, campos e grupos de permissões. | DOM do navegador; estilos e autorização ficam na aplicação. |
| [windows-profile](../packages/windows-profile/README.md) | Manifestos, planos dry-run e execução por adaptador com verificação de resultado. | Não instala nem altera o Windows sem adaptador explícito. |
| [vm-lab](../packages/vm-lab/README.md) | Estado/diagnóstico VirtualBox, screenshots, cópias explícitas e desligamento ACPI. | Requer VBoxManage/Guest Additions; sem desligamento forçado. |

`br-documents` mantém v1.0.3. Os demais iniciam em v1.0.0. Todos têm declarações
TypeScript, testes de contrato e instalação verificada fora do workspace.

## Consumo

As distribuições GitHub Packages usam `@vitoriape/<nome>` e podem ser instaladas
com alias `@lostlibrary/<nome>`. Os tarballs mantêm o namespace original.
Veja [consumo](CONSUMO-DE-PACOTES.md) e os exemplos em `resources/examples/`.

Nenhuma aplicação consumidora, banco, estação ou VM é modificada ao publicar.
Os testes Windows/VirtualBox usam inventário e execução simulados; integrações
reais e homologação de layouts bancários pertencem aos respectivos adaptadores.
