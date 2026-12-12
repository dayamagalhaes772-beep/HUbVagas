# HUbVagas

Plataforma de empregabilidade em português (pt-BR), compartilhando uma base de código entre web, Android e iOS. O produto atende candidatos, empresas e a Agência do Trabalhador.

> **Status:** fundação do projeto e backlog inicial. Integrações externas exigem credenciais próprias e ainda serão implementadas por etapas.

## Arquitetura

Monorepo TypeScript organizado em aplicações e pacotes compartilhados:

- `apps/mobile`: Expo, React Native e Expo Router; executa em Android/iOS e web. Fluxos adaptados por papel (candidato, empresa e agência).
- `apps/api`: API REST Node.js/TypeScript, contrato OpenAPI, autenticação e autorização por papel (RBAC), validação de entrada e lógica de negócio.
- `packages/database`: PostgreSQL e Prisma; migrações e seeds para usuários, empresas, vagas, currículos, candidaturas, notificações e pagamentos.
- `packages/shared`: schemas, tipos e regras compartilhados entre cliente e API. A triagem por IA fica isolada em módulo com provider substituível, JSON validado por schema e remoção prévia de dados protegidos.
- Arquivos em armazenamento compatível com S3 usando URLs assinadas com expiração; extração de PDF/DOCX com revisão manual.
- Notificações persistidas e sincronizadas, processadas por fila com retentativas limitadas; site, Expo Push (FCM/APNs) e e-mail transacional.
- Pagamentos por Pix/cartão por meio de provedor configurável, confirmação exclusivamente por webhook validado e comprovantes/histórico.
- GitHub Actions executa lint, testes e build em pull requests.

### Princípios de segurança e LGPD

Consentimento explícito e revogável para banco de talentos; exportação e exclusão de dados; criptografia em trânsito e repouso; acesso a currículos restrito e auditável, com registro visível ao candidato. A triagem é apenas recomendação: nenhuma reprovação automática. Dados protegidos (idade, gênero, raça, religião, estado civil, deficiência e origem) são excluídos antes do provedor de IA e essa regra deve ser coberta por testes. Disponibilizar termos e política de privacidade antes do cadastro.

## Decisões técnicas

- **Expo + Expo Router** para compartilhar telas e lógica entre web, Android e iOS; **TypeScript** em toda a stack.
- **API REST + OpenAPI** para interoperabilidade e documentação explícita; **PostgreSQL + Prisma** para persistência relacional e migrações versionadas.
- **RBAC no servidor** (não confiar em controles de interface); validação de schemas em limites de API e na resposta de IA.
- Adaptadores para LLM, e-mail, armazenamento, fila e pagamentos, de modo que provedores possam ser substituídos e testes não dependam de serviços reais.
- Segredos somente em variáveis de ambiente; webhooks verificados e operações de pagamento idempotentes.
- A estimativa de alcance de impulsionamento deve ser exibida antes da confirmação de pagamento; destaque ativo ordena vagas nas listagens.

## Instalação e configuração

Requisitos planejados: Node.js LTS, pnpm, PostgreSQL e Expo CLI (via `npx`). Após a implementação da fundação:

```sh
pnpm install
cp .env.example .env
pnpm db:migrate
pnpm db:seed
pnpm dev
```

Configure no `.env` (nunca versionar valores reais):

| Variável | Uso |
| --- | --- |
| `DATABASE_URL` | Conexão PostgreSQL |
| `AUTH_SECRET` | Segredo de sessão/token |
| `S3_ENDPOINT`, `S3_BUCKET`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY` | Armazenamento de currículos |
| `LLM_PROVIDER`, `LLM_API_KEY`, `LLM_MODEL` | Provedor substituível de triagem |
| `PAYMENT_PROVIDER`, `MERCADO_PAGO_ACCESS_TOKEN` ou `STRIPE_SECRET_KEY`, `PAYMENT_WEBHOOK_SECRET` | Cobranças e validação de webhooks |
| `RESEND_API_KEY` ou `SENDGRID_API_KEY`, `MAIL_FROM` | E-mail transacional |
| `REDIS_URL` | Fila de notificações e tarefas |
| `EXPO_PUBLIC_API_URL`, `EXPO_ACCESS_TOKEN` | Cliente Expo e push |

Os nomes finais e as instruções dos provedores serão atualizados junto às respectivas implementações. Não inclua chaves ou dados pessoais nos commits.

## Plano de tarefas

1. Criar monorepo, configuração TypeScript, lint/testes, ambiente local e pipeline CI.
2. Definir modelo relacional, migrações, seeds, autenticação, RBAC e documentação OpenAPI.
3. Implementar cadastro/perfis e fluxos de candidato: currículo, consentimento, privacidade e candidaturas.
4. Implementar empresa: vagas, acompanhamento de candidaturas, busca de talentos e auditoria de acesso.
5. Implementar agência: publicação/moderação, notificações operacionais e relatórios CSV.
6. Implementar triagem isolada com remoção de atributos protegidos, schema JSON, testes e solicitação de revisão humana.
7. Implementar notificações multicanal sincronizadas, preferências, fila e retentativas.
8. Implementar impulsionamento, pagamentos Pix/cartão, webhooks idempotentes e comprovantes.
9. Construir telas Expo Router para web e mobile e configurar builds EAS de desenvolvimento, preview e produção.
10. Validar fluxos E2E, acessibilidade, documentação de privacidade e backlog remanescente.

## Desenvolvimento e qualidade

Os scripts e comandos de CI serão definidos com a fundação do monorepo. A cobertura deve incluir regras RBAC, remoção de campos protegidos na triagem, validação do JSON da IA, permissões de visibilidade do currículo, processamento de webhooks e o fluxo E2E de candidatura.

## Backlog

Acompanhe as issues do GitHub para implementação por módulo, incluindo integrações externas e requisitos que dependem de credenciais/decisões operacionais.