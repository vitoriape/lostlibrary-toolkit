# BR Documents <img src="https://raw.githubusercontent.com/vitoriape/lostlibrary-toolkit/main/packages/br-documents/assets/project-icon.svg" width="48" height="48" align="right" alt="LostLibrary Toolkit"/>

![Project](https://img.shields.io/badge/project-lostlibrary--toolkit-475569?style=flat-square&logo=github&logoColor=white)


<details>
<summary><strong>☰ Index</strong></summary>

- [About](#about)
- [Uso](#uso)
- [API](#api)
- [Integração e limites](#integração-e-limites)
- [Validação](#validação)

</details>

## About

`@lostlibrary/br-documents` v1.0.3: funções puras para CPF e CNPJ numérico/alfanumérico, sem dependências de runtime.

O código de verificação inclui contribuições licenciadas sob MIT. Veja [NOTICE](NOTICE) e [LICENSE](LICENSE).

## Uso

No GitHub Packages, a mesma API é publicada como `@vitoriape/br-documents@1.0.3`.
Use um alias npm para manter os imports `@lostlibrary/br-documents`.

Instale o tarball conforme o [guia de consumo](../../docs/CONSUMO-DE-PACOTES.md).

```javascript
import {
  normalizeDocument, validateDocument, getDocumentType,
  validateCpf, validateCnpj, formatCpf, formatCnpj, formatDocument
} from '@lostlibrary/br-documents';

normalizeDocument('12.abc.345/01de-35'); // '12ABC34501DE35'
validateCnpj('12ABC34501DE35');         // true
validateCpf('529.982.247-25');          // true
getDocumentType('12ABC34501DE35');      // 'cnpj'
formatCnpj('12abc');                   // '12.ABC'
formatCpf('5299');                     // '529.9'
formatDocument('11222', {type: 'cnpj'});// '11.222'
validateDocument('52998224725');        // true
```

## API

| Função | Contrato |
| --- | --- |
| `normalizeDocument(value)` | String em maiúsculas, sem pontuação; null/undefined retornam vazio. Outros tipos lançam TypeError. Não valida. |
| `validateCpf(value)` | Boolean; formato numérico, tamanho, repetições e verificadores. |
| `validateCnpj(value)` | Boolean; primeiras 12 posições alfanuméricas e dois verificadores numéricos. |
| `validateDocument(value, {type})` | Valida CPF/CNPJ; tipo padrão auto, ou cpf/cnpj explícito. |
| `getDocumentType(value)` | cpf, cnpj ou null, somente para documentos válidos. |
| `formatCpf(value)` | Máscara progressiva; filtra caracteres não numéricos e limita a 11 posições. |
| `formatCnpj(value)` | Máscara progressiva; preserva letras na base e limita os verificadores a números. |
| `formatDocument(value, {type})` | Em auto usa CNPJ se houver letras ou mais de 11 posições; caso contrário, CPF. |

Tipos inválidos nas opções lançam RangeError. Validators retornam false para valores que não são strings. Máscaras aceitam string/null/undefined e podem truncar ou remover caracteres.

## Integração e limites

A máscara não demonstra validade. Para campos explicitamente CNPJ, passe `type: 'cnpj'` desde o primeiro caractere. Cursor, eventos, acessibilidade e mensagens permanecem na aplicação.

O pacote não consulta a Receita, não cria CPFs/CNPJs e não comprova existência ou titularidade. Aceitar um CNPJ alfanumérico no cadastro não torna um layout bancário numérico compatível.

Referência técnica: [CNPJ alfanumérico · Receita Federal](https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/programas-e-atividades/cnpj-alfanumerico).

## Validação

Na raiz: `npm test --workspace @lostlibrary/br-documents`. Os testes cobrem verificadores, formatos, letras, zeros, entradas inválidas, máscaras progressivas e round trips.
