# HUbVagas

Fundação de uma plataforma de empregos em pt-BR para web, Android e iOS, com Expo/React Native e uma base de código compartilhada.

> **Status:** existe uma tela inicial Expo (vagas demonstrativas), API mínima e módulo isolado de triagem com teste de remoção de dados protegidos. Ainda não há site hospedado, cadastro real, banco conectado nem integrações externas. O backlog está registrado nas issues do repositório.

## Arquitetura e decisões

- `apps/mobile`: Expo + Expo Router em TypeScript, preparado para web/Android/iOS. A tela atual é apenas uma página inicial demonstrativa.
- `apps/api`: API REST Node.js/TypeScript. `/health` responde estado do serviço; `/api/triage` retorna 503 até um provedor de IA ser implementado/configurado.
- `apps/api/src/triage.ts`: módulo de triagem desacoplado de provedor; remove recursivamente atributos protegidos antes da chamada e valida o JSON de saída com Zod. A IA não toma decisões automáticas.
- `apps/api/openapi.yaml`: contrato OpenAPI inicial.
- GitHub Actions executa lint, testes e build em push e pull request.
- Prisma/PostgreSQL, autenticação/RBAC, armazenamento privado, notificações, pagamentos, fluxos por perfil e controles LGPD completos ainda estão no backlog.

A stack alvo continua sendo PostgreSQL/Prisma, API REST/OpenAPI e adaptadores para LLM, e-mail, armazenamento, fila e pagamentos. Segredos devem ficar apenas em variáveis de ambiente. A lista de módulos e critérios de aceite está nas issues.

## Executar localmente

Requisitos: Node.js 20 ou 22 e pnpm 9 (`npm install --global pnpm`). Não é necessário configurar banco de dados para abrir a tela demonstrativa.

```sh
git clone https://github.com/dayamagalhaes772-beep/HUbVagas.git
cd HUbVagas
pnpm install
pnpm --filter @hubvagas/app dev
```

Abra no navegador o endereço local mostrado pelo Expo (normalmente `http://localhost:8081`). Para executar a API em outro terminal: `pnpm --filter @hubvagas/api dev` (porta 4000; `GET /health`). A tela exibe dados de exemplo e ainda não envia candidaturas.

Para validar o workspace:

```sh
pnpm lint
pnpm test
pnpm build
```

O build web do Expo é exportado para `apps/mobile/dist`. Builds nativos usam EAS (`eas.json` tem perfis development, preview e production). A configuração desses perfis não publica automaticamente o site.

## Variáveis de ambiente

`apps/api` aceita `PORT` (padrão `4000`). `DATABASE_URL` e `LLM_API_KEY` estão reservadas para integrações ainda não implementadas. Use `.env.example` como referência e nunca versione segredos.

## LGPD e triagem

O teste do módulo de triagem verifica a remoção de idade, gênero, raça, religião, estado civil, deficiência e origem, inclusive em campos aninhados e com variações de acentuação. Antes de ativar um provedor real, completar revisão humana, consentimento e controles de acesso.

## Plano de tarefas

1. Completar fundação, ambiente, lint/testes e CI.
2. Implementar modelo relacional, migrações, seeds, API OpenAPI e RBAC.
3. Criar cadastro de candidato, currículo revisável, consentimento, privacidade e candidatura.
4. Criar painel da empresa, ciclo de vida de vagas, candidaturas e busca de talentos.
5. Criar portal da agência e relatórios CSV.
6. Ligar a triagem a provider configurável, mantendo filtragem de atributos protegidos, schema validado e revisão humana.
7. Implementar notificações sincronizadas via site, Expo Push e e-mail, com fila e retentativas.
8. Implementar impulsionamento e pagamentos Pix/cartão por webhook idempotente.
9. Construir fluxos completos Expo para os três perfis e configurar builds EAS.
10. Validar E2E, acessibilidade, exportação/exclusão LGPD e preparar hospedagem.

Veja as issues abertas para o backlog detalhado.