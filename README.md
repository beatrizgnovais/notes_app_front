# notes_app_front

Frontend React + TypeScript para o `notes_app` (Spring Boot / Kotlin).

## Stack

- **Vite** + **React 18** + **TypeScript**
- **react-router-dom** v6 — roteamento
- **axios** — cliente HTTP
- **zod** + **react-hook-form** — formulários e validação
- **react-hot-toast** — feedback visual
- **vitest** + **@testing-library/react** — testes

## Pré-requisitos

- Node.js 18+
- Backend `notes_app` rodando em `http://localhost:8080`

## Setup

```bash
# instalar dependências
npm install

# rodar em modo desenvolvimento
npm run dev

# rodar testes unitários
npm test

# build de produção
npm run build
```

Copie o `.env` se necessário:

```bash
cp .env .env.local
# edite VITE_API_BASE_URL se o backend rodar em outra porta
```

## Fluxo de uso

1. Acesse `/register` para criar sua conta (chama `POST /users`).
2. Após o cadastro, a sessão é salva automaticamente e você é redirecionado para `/notes`.
3. Na tela de notas, você vê apenas **suas notas** (filtro local por `userId`).
4. Crie, edite ou delete notas. Todas as operações chamam a API real.
5. Faça logout pelo botão no header — a sessão é removida do `localStorage`.

## Auth provisória (importante)

Como o backend não possui endpoint de login nem JWT:

- **Cadastro**: usa `POST /users` normalmente.
- **Login**: usa `GET /users`, localiza o usuário pelo e-mail e salva a sessão.
- **Verificação de senha**: acontece **somente no cliente** e é apenas visual — qualquer senha é aceita enquanto o e-mail existir.
- **Segurança**: zero proteção real. Isto é intencional para este estágio de desenvolvimento.

## Estrutura de pastas

```
src/
├── app/                    # App.tsx, providers, router
├── features/
│   ├── auth/
│   │   ├── components/     # ProtectedRoute
│   │   ├── store/          # AuthContext + useAuth
│   │   └── service/        # (futuro: authService com JWT)
│   └── notes/
│       ├── components/     # NoteCard, NoteFormModal
│       ├── hooks/          # useNotes
│       └── service/        # notesService (filtro + CRUD)
├── pages/                  # RegisterPage, LoginPage, NotesPage
├── shared/
│   ├── api/                # httpClient, usersApi, notesApi
│   ├── types/              # User, Note, ApiError
│   └── ui/                 # Button, Input, Textarea, Spinner...
└── test/                   # testes unitários
```

## Contratos da API

| Método | Rota | Body | Resposta |
|--------|------|------|----------|
| `POST` | `/users` | `{ email, password }` | `201 { id, email }` |
| `GET` | `/users` | — | `200 User[]` |
| `POST` | `/notes` | `{ title, content, userId }` | `201 Note` |
| `GET` | `/notes` | — | `200 Note[]` |
| `PUT` | `/notes/:id` | `{ title, content }` | `200 Note` |
| `DELETE` | `/notes/:id` | — | `204` |

## Evolução futura recomendada

1. Criar endpoint `POST /auth/login` no backend (JWT + BCrypt).
2. Ajustar `AuthContext` para enviar `Authorization: Bearer <token>`.
3. Criar endpoint `GET /notes/me` para filtrar notas no servidor.
4. Adicionar refresh token e expiração de sessão.
