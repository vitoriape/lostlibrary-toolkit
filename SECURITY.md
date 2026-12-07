# Segurança <img src="https://raw.githubusercontent.com/vitoriape/lostlibrary-toolkit/main/assets/lostlibrary-symbol.svg" width="48" height="48" align="right" alt="LostLibrary"/>

![Project](https://img.shields.io/badge/project-lostlibrary--toolkit-475569?style=flat-square&logo=github&logoColor=white)

## About

O toolkit não precisa de credenciais, bancos ou dados de clientes para executar seus testes.

## Informações sensíveis

Não inclua tokens, arquivos `.env`, certificados, dumps, backups do CRM ou cadastros reais em código, fixtures, commits ou issues.

Se houver uma falha com dados sensíveis, comunique-a ao mantenedor por um canal privado já estabelecido. Não publique o segredo para demonstrar o problema. Caso haja exposição, revogue a credencial e avalie o histórico; remover apenas a linha atual não apaga commits anteriores.

## Limites de confiança

Validar CPF/CNPJ verifica formato e dígitos, não existência, titularidade, situação cadastral ou permissão de uso. Máscaras e normalização podem alterar a entrada; valide o documento antes de salvar.

Pacotes de autorização e arquivos financeiros permanecem planejados. Sua futura extração deve preservar testes e fronteiras das aplicações consumidoras.
