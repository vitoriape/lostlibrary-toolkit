# Arquitetura <img src="https://raw.githubusercontent.com/vitoriape/lostlibrary-toolkit/main/assets/lostlibrary-symbol.svg" width="48" height="48" align="right" alt="LostLibrary"/>

![Project](https://img.shields.io/badge/project-lostlibrary--toolkit-475569?style=flat-square&logo=github&logoColor=white)

<details>
<summary><strong>Index</strong></summary>

- [About](#about)
- [Organização](#organização)
- [Fronteiras](#fronteiras)
- [Dependências](#dependências)
- [Distribuição](#distribuição)

</details>

## About

Um repositório, vários pacotes independentes. O workspace facilita desenvolvimento conjunto; o consumidor recebe apenas os arquivos do pacote escolhido.

## Organização

- `packages/<nome>/src`: implementação e declarações públicas.
- `packages/<nome>/test`: testes do contrato e limites relevantes.
- `resources/`: exemplos, fixtures técnicas e templates.
- `scripts/`: ferramentas do repositório, fora dos pacotes distribuídos.
- `docs/`: guias comuns; detalhes de API ficam no README de cada pacote.

## Fronteiras

O núcleo de `br-documents` é puro: não acessa DOM, rede, disco, banco ou variáveis de ambiente. A integração com eventos, posição do cursor e mensagens de formulário pertence à aplicação.

Não copie um módulo inteiro de um ERP para transformá-lo em biblioteca. Separe o núcleo reutilizável dos adaptadores e preserve a licença da origem. Permissões, cálculos contratuais e regras bancárias específicas não são generalizados automaticamente.

Pacotes podem usar linguagens diferentes no futuro. Esta versão configura somente JavaScript ESM com tipos TypeScript; Python e PowerShell precisam de convenções e ferramentas próprias antes de ganhar pacotes implementados.

## Dependências

Declare dependências no pacote que realmente as utiliza. A raiz deve conter somente ferramentas compartilhadas. Não use importações relativas para alcançar o `src` de outro pacote; consuma seu nome e exportações públicas.

## Distribuição

O repositório é público. Os oito workspaces mantêm `private: true` para evitar publicação acidental da origem. Tarballs usam `@lostlibrary`; cópias preparadas em `artifacts/github-packages/` são publicadas como `@vitoriape` pelo workflow manual. Os pacotes não têm dependências de runtime. JSDOM e TypeScript ficam apenas nas ferramentas de desenvolvimento.

Veja [Consumo](CONSUMO-DE-PACOTES.md) e [Releases](RELEASES.md).
