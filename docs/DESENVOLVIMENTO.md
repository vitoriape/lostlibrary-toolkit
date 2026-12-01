# Desenvolvimento local <img src="../assets/lostlibrary-symbol.svg" height="48" align="right" alt="LostLibrary Toolkit"/>

![Project](https://img.shields.io/badge/project-lostlibrary--toolkit-475569?style=flat-square&logo=github&logoColor=white)

<details>
<summary><strong>☰ Index</strong></summary>

- [About](#about)
- [Preparar](#preparar)
- [Comandos](#comandos)
- [Alterar](#alterar)

</details>

## About

Requisitos: Node.js 24 e npm 11 ou superior. A versão usada na criação foi Node.js 24.22.1 e npm 11.19.1.

## Preparar

```powershell
npm ci --ignore-scripts
npm run check
```

A instalação cria os links locais dos workspaces. Esta versão não tem dependências externas e não exige arquivo `.env`.

## Comandos

| Comando | Resultado |
| --- | --- |
| `npm test` | Testes Node dos pacotes. |
| `npm run check` | Estrutura, versões, JSON, links locais e testes. |
| `npm test --workspace @lostlibrary/br-documents` | Testes somente do pacote. |
| `npm run example:documents` | Exemplo usando a exportação pública. |
| `npm run pack:documents` | Tarball distribuível em `artifacts/`. |
| `npm run verify:package` | Instala o tarball num consumidor temporário independente e verifica as exportações. |

Execute os comandos npm documentados no terminal do projeto.

## Alterar

1. Mude o pacote responsável e seus testes.
2. Atualize o README/API se o contrato mudar.
3. Registre a alteração no changelog do pacote e no histórico do toolkit quando aplicável.
4. Execute `npm run check` e confira o conteúdo do tarball antes de distribuir.

Não copie backups, dados de clientes ou credenciais para fixtures. A CI reproduz instalação, verificações, exemplo e empacotamento em Linux e Windows.
