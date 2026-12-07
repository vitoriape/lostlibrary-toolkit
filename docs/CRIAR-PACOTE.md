# Criar um pacote <img src="https://raw.githubusercontent.com/vitoriape/lostlibrary-toolkit/main/assets/lostlibrary-symbol.svg" width="48" height="48" align="right" alt="LostLibrary"/>

![Project](https://img.shields.io/badge/project-lostlibrary--toolkit-475569?style=flat-square&logo=github&logoColor=white)

## About

Comece com um problema concreto e um contrato pequeno. Use os [templates](../resources/templates/README.md) como modelo, não como implementação pronta.

## Estrutura mínima

```text
packages/nome-do-pacote/
├── src/index.js
├── src/index.d.ts
├── test/contract.test.js
├── package.json
├── README.md
├── CHANGELOG.md
├── LICENSE
└── NOTICE
```

## Procedimento

1. Defina propósito, entradas, saídas, erros e limites.
2. Crie a pasta e adapte os arquivos de template.
3. Escolha um nome `@lostlibrary/nome-do-pacote`.
4. Exporte somente a API pública; use `files` para controlar o tarball.
5. Escreva testes relevantes, um exemplo e a documentação.
6. Atualize o catálogo e execute `npm install --package-lock-only --ignore-scripts`.
7. Rode `npm run check` e teste a distribuição.

Os placeholders `__PACKAGE_NAME__` e `__DESCRIPTION__` precisam ser substituídos. Arquivos `.tmpl` não entram nos workspaces e não são distribuídos.

## Decisões

Uma biblioteca não deve assumir conexão SQL, sessão HTTP, caminho de arquivo de cliente ou marca de aplicação. Crie adaptadores quando necessário. Se a implementação exigir Python ou PowerShell, defina primeiro como instalar, testar e distribuir esse tipo de pacote; os templates atuais são ESM.

Siga [Contribuição](../CONTRIBUTING.md) e [Versioning](../CHANGELOG.md#versioning).
