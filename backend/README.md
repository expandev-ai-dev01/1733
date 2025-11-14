# NoteDB Backend API

Sistema minimalista para gerenciamento de notas com backend Node.js/TypeScript e SQL Server.

## Tecnologias

- **Runtime**: Node.js
- **Linguagem**: TypeScript
- **Framework**: Express.js
- **Banco de Dados**: Microsoft SQL Server
- **Validação**: Zod

## Estrutura do Projeto

```
src/
├── api/                    # Controladores de API
│   └── v1/                 # Versão 1 da API
│       └── internal/       # Endpoints autenticados
├── routes/                 # Definições de rotas
│   └── v1/                 # Rotas versão 1
├── middleware/             # Middlewares Express
│   ├── crud/               # Middleware CRUD
│   ├── error/              # Tratamento de erros
│   └── notFound/           # Handler 404
├── services/               # Lógica de negócio
├── utils/                  # Utilitários
│   ├── database/           # Operações de banco
│   └── zodValidation/      # Schemas de validação
├── config/                 # Configurações
└── server.ts               # Ponto de entrada
```

## Instalação

1. Clone o repositório
2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:
```bash
cp .env.example .env
```

4. Edite o arquivo `.env` com suas configurações de banco de dados

## Scripts Disponíveis

- `npm run dev` - Inicia o servidor em modo desenvolvimento
- `npm run build` - Compila o projeto para produção
- `npm start` - Inicia o servidor em modo produção

## Endpoints da API

### Health Check
- `GET /health` - Verifica o status da API

### API v1
Base URL: `/api/v1`

#### Rotas Internas (Autenticadas)
Base URL: `/api/v1/internal`

*As rotas de funcionalidades serão adicionadas aqui*

## Desenvolvimento

### Adicionando Novas Funcionalidades

1. Crie os stored procedures no banco de dados
2. Adicione os tipos TypeScript em `src/services/[feature]/[feature]Types.ts`
3. Implemente a lógica de negócio em `src/services/[feature]/[feature]Rules.ts`
4. Crie os controladores em `src/api/v1/internal/[feature]/controller.ts`
5. Configure as rotas em `src/routes/v1/internalRoutes.ts`

### Padrões de Código

- Use TypeScript strict mode
- Siga os padrões de nomenclatura estabelecidos
- Documente funções complexas com TSDoc
- Implemente validação com Zod
- Use o middleware CRUD para operações padrão

## Segurança

- Helmet para headers de segurança
- CORS configurável por ambiente
- Validação de entrada com Zod
- Prepared statements para queries SQL

## Licença

ISC