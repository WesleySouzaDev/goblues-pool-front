# GoBlues Pool: front-end

Interface web da [API GoBlues Pool](https://github.com/WesleySouzaDev/goblues-pool), SaaS para profissionais de limpeza de piscinas.

## Stack

| Pacote | Uso |
| --- | --- |
| Next.js 16 (App Router, Turbopack) | Framework, com `cacheComponents` e Partial Prefetching |
| React 19 | Server Components, Server Actions, `useActionState` |
| Tailwind CSS 4 | Estilos, com tokens semânticos e tema escuro automático |
| Zod 4 | Validação dos formulários, com as mesmas regras da API |
| lucide-react | Ícones (só os usados vão para o bundle) |

## Como rodar

```bash
cp .env.example .env.local   # ajuste API_URL se precisar
pnpm install
pnpm dev                     # http://localhost:3000
```

A API precisa estar no ar (`make run` no repositório do back-end).

| Variável | Padrão | Descrição |
| --- | --- | --- |
| `API_URL` | `http://localhost:8080/api/v1` | URL da API. Lida só no servidor. |

## Arquitetura

O Next funciona como **BFF** (backend-for-frontend): o navegador nunca fala direto com a API Go.

```
Navegador ──(cookie httpOnly)──▶ Next.js (Server Components / Server Actions) ──(Bearer JWT)──▶ API Go
```

- **Token em cookie `httpOnly`** (`gb_session`, `SameSite=Lax`, `Secure` em produção, expira junto com o JWT). O JavaScript da página não consegue ler o token, o que protege contra roubo por XSS.
- **Sem CORS na prática**: as chamadas saem do servidor do Next. O `CORS_ALLOWED_ORIGINS` da API continua obrigatório lá, mas não afeta este front.
- **`src/proxy.ts`**: checagem otimista (lê o cookie e o `exp` do JWT, sem chamar a API). Redireciona `/painel/*` para `/entrar?next=...` e quem já está logado para fora de `/entrar` e `/cadastro`.
- **`src/lib/auth.ts`** (Data Access Layer): `getCurrentUser()` valida a sessão na API (`GET /users/me`) com `'use cache: private'`. A chamada é deduplicada no request e fica no cache do roteador do cliente, então navegar dentro do painel não chama a API de novo. As actions que alteram o usuário chamam `updateTag('me')`.
- **Sessão inválida** (token revogado ou conta apagada): o render redireciona para `/auth/expirado`, uma Route Handler que apaga o cookie e manda para `/entrar?expirado=1`.
- **Server Actions** (`src/actions/`): cada uma relê a sessão, valida com Zod e traduz para pt-BR os erros conhecidos da API.

### Performance

- `/`, `/entrar` e `/cadastro` são **estáticas** (geradas no build).
- `/painel` e `/painel/conta` usam **Partial Prerender**: o layout, a navegação e os formulários de senha e exclusão vêm do shell estático. Só o que depende do usuário chega por streaming, atrás de `<Suspense>` com skeleton.
- Formulários funcionam **sem JavaScript** (progressive enhancement) e mantêm os valores digitados quando há erro.
- Nenhuma imagem: a ilustração da landing é feita em CSS/SVG.

## Estrutura

```
src/
  proxy.ts                 proteção otimista de rotas
  actions/                 Server Actions (auth, account)
  app/
    page.tsx               landing (estática)
    (auth)/entrar|cadastro login e cadastro (estáticas)
    painel/                área logada (layout, painel, conta, error)
    auth/expirado/         limpa sessão inválida
  components/
    ui/                    Button, Input, Field, Card, Alert
    forms/                 formulários com useActionState
  lib/
    api.ts                 cliente da API (server-only)
    auth.ts                getCurrentUser / requireToken (DAL)
    session.ts             cookie de sessão
    jwt.ts                 leitura do exp (também roda no proxy)
    validation.ts          schemas Zod espelhando a API
    errors.ts              tradução das mensagens da API
```

## Rotas

| Rota | Acesso | Endpoint da API |
| --- | --- | --- |
| `/` | público | (nenhum) |
| `/entrar` | público | `POST /auth/login` |
| `/cadastro` | público | `POST /auth/register` |
| `/painel` | logado | `GET /users/me`, `GET /health` |
| `/painel/conta` | logado | `GET`, `PUT` e `DELETE /users/me` |
