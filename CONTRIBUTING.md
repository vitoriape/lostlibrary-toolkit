# Contribuição <img src="https://raw.githubusercontent.com/vitoriape/lostlibrary-toolkit/main/assets/lostlibrary-symbol.svg" width="48" height="48" align="right" alt="LostLibrary"/>

![Project](https://img.shields.io/badge/project-lostlibrary--toolkit-475569?style=flat-square&logo=github&logoColor=white)

<details>
<summary><strong>Index</strong></summary>

- [About](#about)
- [Fluxo](#fluxo)
- [Commits](#commits)
- [Documentação e versões](#documentação-e-versões)
- [Dados e licença](#dados-e-licença)

</details>

## About

Mudanças devem resolver um caso concreto sem acoplar o pacote ao projeto de origem.

## Fluxo

1. Crie uma branch curta a partir de `main`.
2. Altere implementação, testes e documentação correspondente.
3. Rode `npm run check` e, se afetar distribuição, `npm run pack:documents`.
4. Abra um PR explicando problema, comportamento resultante e validação.

## Commits

Siga o padrão já usado nos projetos: prefixo convencional e descrição em português.

```text
feat(br-documents): adiciona nova função de normalização
fix(br-documents): corrige validação de documento
docs: atualiza guia de consumo dos pacotes
chore: ajusta ferramentas do monorepo
```

## Documentação e versões

Mantenha cabeçalho com símbolo, badge de projeto, índice quando útil, exemplos executáveis e rodapé. Evite listas de funcionalidades que ainda não existem: identifique-as como planejadas.

As regras de incremento, sincronização e tags estão em [Versioning](CHANGELOG.md#versioning).

## Dados e licença

Use somente exemplos técnicos em testes. Preserve a licença e atribuição do código extraído. Problemas envolvendo segredos ou dados reais devem seguir [Segurança](SECURITY.md).
