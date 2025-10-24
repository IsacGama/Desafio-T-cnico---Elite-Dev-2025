# 🎬 Lista de Filmes - Desafio Elite Dev Verzel

Uma aplicação fullstack para pesquisar filmes e gerenciar uma lista de favoritos, integrando-se com a API do The Movie Database (TMDb).

🌐 **Deploy em Produção**: [https://desafiotecnicoelitedevfrontend.isacgama.tech/](https://desafiotecnicoelitedevfrontend.isacgama.tech/)

## 📋 Sobre o Projeto

Esta aplicação foi desenvolvida como parte do **Desafio Elite Dev** da Verzel, demonstrando conhecimentos em desenvolvimento Front-End e Back-End, lógica de programação e integração com APIs externas.

### ✨ Funcionalidades

**Front-End:**

- 🔍 Interface de pesquisa de filmes
- ⭐ Exibição de detalhes dos filmes com nota do TMDb (rating)
- ❤️ Gerenciamento de lista de filmes favoritos (adicionar/remover)
- 📱 Design responsivo e moderno

**Back-End:**

- 🔌 Gestão das chamadas para a API do TMDb
- 💾 Armazenamento da lista de filmes favoritos
- 🔗 Implementação de lógica para compartilhamento da lista via link

## 🛠️ Tecnologias Utilizadas

### Front-End

- **React** 19.1.1 - Biblioteca JavaScript para construção de interfaces
- **TypeScript** 5.9.3 - Superset tipado do JavaScript
- **Vite** - Build tool e servidor de desenvolvimento
- **React Router DOM** 7.9.4 - Roteamento da aplicação
- **React Query** 3.39.3 - Gerenciamento de estado e cache de dados
- **Tailwind CSS** 4.1.16 - Framework CSS utility-first
- **Axios** 1.12.2 - Cliente HTTP para requisições

### Back-End

- **Node.js** com **Express** 5.1.0 - Framework web
- **TypeScript** - Tipagem estática
- **Prisma** 6.18.0 - ORM para banco de dados
- **PostgreSQL** - Banco de dados relacional
- **Axios** 1.12.2 - Requisições HTTP para TMDb API
- **CORS** 2.8.5 - Controle de acesso HTTP
- **dotenv** 17.2.3 - Gerenciamento de variáveis de ambiente
- **Jest** 29.7.0 - Framework de testes
- **Supertest** 7.0.0 - Testes de API HTTP

## 📁 Estrutura do Projeto

```
├── backend/
│   ├── src/
│   │   ├── controllers/      # Controladores das rotas
│   │   ├── routes/           # Definição das rotas
│   │   ├── services/         # Serviços (TMDb API)
│   │   ├── prisma/           # Cliente Prisma
│   │   └── index.js          # Entrada da aplicação
│   ├── __tests__/            # Testes unitários
│   │   ├── setup.js          # Configuração dos testes
│   │   ├── favorite.controller.test.js
│   │   ├── movie.controller.test.js
│   │   └── tmdb.service.test.js
│   ├── prisma/
│   │   ├── schema.prisma     # Schema do banco de dados
│   │   └── migrations/       # Migrações do banco
│   ├── coverage/             # Relatório de cobertura (gerado)
│   ├── Dockerfile            # Dockerfile do backend
│   ├── .dockerignore         # Arquivos ignorados no build
│   ├── jest.config.js        # Configuração do Jest
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/       # Componentes reutilizáveis
│   │   ├── pages/            # Páginas da aplicação
│   │   ├── services/         # Serviços de API
│   │   ├── hooks/            # Custom hooks
│   │   ├── types/            # Definições de tipos TypeScript
│   │   └── App.tsx           # Componente principal
│   ├── Dockerfile            # Dockerfile do frontend
│   ├── .dockerignore         # Arquivos ignorados no build
│   └── package.json
│
├── docker-compose.yml        # Orquestração dos containers
├── .env.example              # Exemplo de variáveis de ambiente
└── README.md                 # Este arquivo
```

## 🚀 Como Executar o Projeto

### Pré-requisitos

- Node.js (versão 18 ou superior)
- pnpm (gerenciador de pacotes)
- PostgreSQL (versão 12 ou superior)
- Chave de API do TMDb ([obtenha aqui](https://www.themoviedb.org/settings/api))

### 1️⃣ Configuração do Banco de Dados

Certifique-se de que há um postgres rodando e coloque a url no env do backend conforme o exemplo no passo a seguir

### 2️⃣ Configuração do Backend

```bash
# Navegue até a pasta do backend
cd backend

# Instale as dependências
pnpm install

# Configure as variáveis de ambiente
# Crie um arquivo .env com base no exemplo abaixo:
```

**Arquivo `.env` do backend:**

```env
DATABASE_URL="postgresql://usuario:senha@enderecoDoPostgres/postgres?sslmode=disable"
TMDB_API_KEY="sua_chave_api_aqui"
PORT=3000
```

```bash
# Execute as migrações do banco de dados
pnpm prisma migrate dev

# Inicie o servidor de desenvolvimento
pnpm dev
```

O servidor estará rodando em `http://localhost:3000`

### 3️⃣ Configuração do Frontend

```bash
# Em outro terminal, navegue até a pasta do frontend
cd frontend

# Instale as dependências
pnpm install

# Configure as variáveis de ambiente
# Crie um arquivo .env com:
```

**Arquivo `.env` do frontend:**

```env
VITE_API_URL=http://localhost:3000/api
```

```bash
# Inicie o servidor de desenvolvimento
pnpm dev
```

O frontend estará disponível em `http://localhost:5173`

## � Executar com Docker

### Opção 1: Docker Compose (Recomendado)

A forma mais fácil de executar toda a aplicação (Frontend + Backend + PostgreSQL) é usando Docker Compose:

```bash
# 1. Copie o arquivo de exemplo de variáveis de ambiente
cp .env.example .env

# 2. Edite o arquivo .env e adicione sua chave da API do TMDb
# TMDB_API_KEY=sua_chave_api_aqui

# 3. Execute todos os serviços
docker-compose up -d

# Para ver os logs
docker-compose logs -f

# Para parar os serviços
docker-compose down
```

Depois que os containers estiverem rodando:

- **Frontend**: `http://localhost`
- **Backend**: `http://localhost:3000`
- **PostgreSQL**: `localhost:5432`

### Opção 2: Build Manual com Suporte Multi-Arquitetura

Para construir imagens Docker que funcionam tanto em **x86_64** quanto em **ARM64** (Apple Silicon):

#### Backend

```bash
cd backend

# Build simples (arquitetura local)
docker build -t movielist-backend .

# Build multi-arquitetura (x86_64 e ARM64)
docker buildx build --platform linux/amd64,linux/arm64 -t movielist-backend:latest .

# Executar o container
docker run -d \
  --name movielist-backend \
  -p 3000:3000 \
  -e DATABASE_URL="postgresql://usuario:senha@host:5432/postgres" \
  -e TMDB_API_KEY="sua_chave_api" \
  -e PORT=3000 \
  movielist-backend
```

#### Frontend

```bash
cd frontend

# Build simples (arquitetura local)
docker build -t movielist-frontend .

# Build multi-arquitetura (x86_64 e ARM64)
docker buildx build --platform linux/amd64,linux/arm64 -t movielist-frontend:latest .

# Executar o container
docker run -d \
  --name movielist-frontend \
  -p 80:80 \
  movielist-frontend
```

#### Configurar Docker Buildx (se necessário)

Se você ainda não tem o buildx configurado:

```bash
# Criar e usar um novo builder
docker buildx create --name multiarch --driver docker-container --use

# Verificar builders disponíveis
docker buildx ls

# Inspecionar o builder
docker buildx inspect --bootstrap
```

### Estrutura dos Dockerfiles

**Backend (`backend/Dockerfile`):**

- Multi-stage build para otimização
- Suporte para x86_64 e ARM64
- Inclui Prisma Client pré-gerado
- Executa migrações automaticamente ao iniciar
- Tamanho otimizado com Alpine Linux

**Frontend (`frontend/Dockerfile`):**

- Build da aplicação React com Vite
- Servido pelo Nginx
- Configuração SPA para React Router
- Multi-arquitetura (x86_64 e ARM64)
- Imagem final extremamente leve

## �📡 Endpoints da API

### Filmes

- `GET /api/movies/search?query={termo}` - Pesquisa filmes no TMDb
- `GET /api/movies/:id` - Obtém detalhes de um filme específico

### Favoritos

- `GET /api/favorites` - Lista todos os filmes favoritos
- `POST /api/favorites` - Adiciona um filme aos favoritos
- `DELETE /api/favorites/:id` - Remove um filme dos favoritos

## 🗄️ Banco de Dados

O schema do Prisma define a seguinte estrutura:

```prisma
model Favorite {
  id          Int      @id @default(autoincrement())
  movieId     Int      @unique
  title       String
  posterPath  String?
  overview    String?
  rating      Float?
  createdAt   DateTime @default(now())
}

model Share {
  id         Int      @id @default(autoincrement())
  token      String   @unique
  userId     String
  movieIds   Json
  createdAt  DateTime @default(now())
}
```

## 🎨 Recursos Implementados

- ✅ Pesquisa de filmes em tempo real
- ✅ Visualização de detalhes dos filmes (título, sinopse, poster, rating)
- ✅ Sistema de favoritos persistente
- ✅ Interface responsiva e intuitiva
- ✅ Tratamento de erros e estados de carregamento
- ✅ Cache de requisições com React Query
- ✅ Validação de dados no backend
- ✅ Tipagem completa com TypeScript
- ✅ Testes unitários com Jest (Backend)
- ✅ Cobertura de código automatizada

## 🧪 Testes Unitários

O backend possui uma suite completa de testes unitários usando **Jest** e **Supertest**.

### Executar Testes

```bash
cd backend

# Executar todos os testes
pnpm test

# Executar testes em modo watch (desenvolvimento)
pnpm test:watch

# Executar testes com relatório de cobertura
pnpm test:coverage
```

### Cobertura de Testes

Os testes cobrem:

- ✅ **Controllers**: Testes de todas as rotas e validações
  - `FavoriteController`: CRUD de favoritos e compartilhamento
  - `MovieController`: Busca e detalhes de filmes
- ✅ **Services**: Integração com API do TMDb
  - `tmdbService`: Busca de filmes e detalhes
- ✅ **Validações**: Tratamento de erros e casos extremos
- ✅ **Mocks**: Prisma Client e API externa

### Estrutura dos Testes

```
backend/
├── __tests__/
│   ├── setup.js                      # Configuração global
│   ├── favorite.controller.test.js   # Testes do controller de favoritos
│   ├── movie.controller.test.js      # Testes do controller de filmes
│   └── tmdb.service.test.js          # Testes do serviço TMDb
├── jest.config.js                    # Configuração do Jest
└── coverage/                         # Relatório de cobertura (gerado)
```

### Relatório de Cobertura

Após executar `pnpm test:coverage`, você pode visualizar o relatório em:

- **Terminal**: Resumo da cobertura
- **HTML**: Abra `backend/coverage/lcov-report/index.html` no navegador

A meta de cobertura é:

- **Statements**: > 80%
- **Branches**: > 75%
- **Functions**: > 80%
- **Lines**: > 80%

## 📝 Scripts Disponíveis

### Backend

```bash
pnpm dev                    # Inicia o servidor em modo desenvolvimento
pnpm test                   # Executa todos os testes unitários
pnpm test:watch             # Executa testes em modo watch
pnpm test:coverage          # Gera relatório de cobertura
pnpm prisma studio          # Abre interface visual do banco de dados
pnpm prisma migrate dev     # Cria e executa migrações
```

### Frontend

```bash
pnpm dev          # Inicia o servidor de desenvolvimento
pnpm build        # Cria build de produção
pnpm preview      # Preview da build de produção
pnpm lint         # Executa o linter
```

### Docker

```bash
docker-compose up -d        # Inicia todos os serviços
docker-compose down         # Para todos os serviços
docker-compose logs -f      # Visualiza logs em tempo real
docker-compose ps           # Lista containers em execução
docker-compose restart      # Reinicia os serviços
```

## 🔧 Configuração do Prisma

Para visualizar e gerenciar os dados do banco de dados:

```bash
cd backend
pnpm prisma studio
```

Isso abrirá uma interface visual em `http://localhost:5555`

## 🌐 Variáveis de Ambiente

### Backend (`.env`)

```env
DATABASE_URL      # String de conexão do PostgreSQL
TMDB_API_KEY      # Chave da API do TMDb
PORT              # Porta do servidor (padrão: 3234)
```

### Frontend (`.env`)

```env
VITE_API_URL      # URL da API backend
```

## � Imagens Docker Públicas

As imagens Docker estão disponíveis publicamente no Docker Hub e são utilizadas no deploy em produção:

- **Backend**: [`isacgama/desafiotecnicoelitedevbackend`](https://hub.docker.com/r/isacgama/desafiotecnicoelitedevbackend)
- **Frontend**: [`isacgama/desafiotecnicoelitedevfrontend`](https://hub.docker.com/r/isacgama/desafiotecnicoelitedevfrontend)

### Características das Imagens:

- ✅ **Multi-arquitetura**: Suportam x86_64 (Intel/AMD) e ARM64 (Apple Silicon, ARM servers)
- ✅ **Otimizadas**: Usam Alpine Linux para tamanho reduzido
- ✅ **Produção**: Mesmas imagens usadas no deploy em produção na Oracle Cloud Infrastructure

### Usar as Imagens:

```bash
# Pull das imagens
docker pull isacgama/desafiotecnicoelitedevbackend:latest
docker pull isacgama/desafiotecnicoelitedevfrontend:latest

# Executar backend
docker run -d -p 3000:3000 \
  -e DATABASE_URL="postgresql://user:pass@host:5432/db" \
  -e TMDB_API_KEY="sua_chave" \
  -e PORT=3000 \
  isacgama/desafiotecnicoelitedevbackend:latest

# Executar frontend
docker run -d -p 80:80 \
  isacgama/desafiotecnicoelitedevfrontend:latest
```

**Nota**: O frontend foi buildado com a URL da API de produção. Para desenvolvimento local, você precisará buildar uma nova imagem com `--build-arg VITE_API_URL=http://localhost:3000/api`

## �📚 Documentação da API TMDb

- [The Movie Database API](https://developers.themoviedb.org/3)
- [Obter chave de API](https://www.themoviedb.org/settings/api)

## 🤝 Contribuindo

Este é um projeto de desafio técnico. Para melhorias ou sugestões, sinta-se livre para abrir issues ou pull requests.

## 📄 Licença

ISC

## 🌐 Deploy em Produção

A aplicação está disponível publicamente e hospedada na **Oracle Cloud Infrastructure (OCI)**:

### 🔗 URLs de Acesso:

- **Frontend**: [https://desafiotecnicoelitedevfrontend.isacgama.tech/](https://desafiotecnicoelitedevfrontend.isacgama.tech/)
- **Backend API**: [https://desafiotecnicoelitedevbackend.isacgama.tech/](https://desafiotecnicoelitedevbackend.isacgama.tech/)

### 🐳 Imagens Docker Públicas:

As imagens utilizadas no deploy estão disponíveis no Docker Hub:

- **Frontend**: [`isacgama/desafiotecnicoelitedevfrontend`](https://hub.docker.com/r/isacgama/desafiotecnicoelitedevfrontend)
- **Backend**: [`isacgama/desafiotecnicoelitedevbackend`](https://hub.docker.com/r/isacgama/desafiotecnicoelitedevbackend)

### ⚙️ Infraestrutura:

- **Cloud Provider**: Oracle Cloud Infrastructure (OCI)
- **Arquitetura**: Multi-arquitetura (x86_64 e ARM64)
- **Banco de Dados**: PostgreSQL
- **Container Runtime**: Docker

Você pode usar as mesmas imagens para fazer deploy em qualquer ambiente que suporte Docker!

```bash
# Pull das imagens
docker pull isacgama/desafiotecnicoelitedevfrontend:latest
docker pull isacgama/desafiotecnicoelitedevbackend:latest
```

## 👨‍💻 Autor

Desenvolvido como parte do Desafio Elite Dev - Verzel

---
