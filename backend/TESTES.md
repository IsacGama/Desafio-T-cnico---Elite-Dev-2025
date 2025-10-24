# 🧪 Guia de Testes da API de Filmes

## 🚀 Como Iniciar

1. **Inicie o servidor:**
   ```bash
   pnpm run dev
   ```
   O servidor rodará em: `http://localhost:3234`

## 📋 Métodos para Testar

### **Opção 1: REST Client (VS Code)** ⭐ RECOMENDADO

1. Instale a extensão "REST Client" no VS Code
2. Abra o arquivo `api-tests.http`
3. Clique em "Send Request" acima de cada requisição
4. Veja as respostas diretamente no VS Code

### **Opção 2: Terminal com cURL**

Execute o script de testes:

```bash
./test-api.sh
```

Ou teste manualmente:

#### 🎬 Buscar Filmes

```bash
curl "http://localhost:3234/api/movies/search?q=Matrix"
```

#### 🎥 Detalhes de um Filme

```bash
curl "http://localhost:3234/api/movies/603"
```

#### ⭐ Adicionar aos Favoritos

```bash
curl -X POST "http://localhost:3234/api/favorites" \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user123",
    "movieId": 603,
    "title": "The Matrix",
    "posterPath": "/path.jpg",
    "rating": 8.7
  }'
```

#### 📝 Listar Favoritos

```bash
curl "http://localhost:3234/api/favorites?userId=user123"
```

#### 🗑️ Remover Favorito

```bash
curl -X DELETE "http://localhost:3234/api/favorites/1"
```

#### 🔗 Compartilhar Favoritos

```bash
curl -X POST "http://localhost:3234/api/favorites/share" \
  -H "Content-Type: application/json" \
  -d '{"userId": "user123"}'
```

#### 👀 Ver Favoritos Compartilhados

```bash
curl "http://localhost:3234/api/favorites/share/TOKEN_RETORNADO"
```

### **Opção 3: Postman ou Insomnia**

Importe este JSON:

```json
{
  "name": "API Filmes",
  "requests": [
    {
      "name": "Buscar Filmes",
      "method": "GET",
      "url": "http://localhost:3234/api/movies/search?q=Matrix"
    },
    {
      "name": "Detalhes Filme",
      "method": "GET",
      "url": "http://localhost:3234/api/movies/603"
    },
    {
      "name": "Adicionar Favorito",
      "method": "POST",
      "url": "http://localhost:3234/api/favorites",
      "body": {
        "userId": "user123",
        "movieId": 603,
        "title": "The Matrix",
        "posterPath": "/path.jpg",
        "rating": 8.7
      }
    },
    {
      "name": "Listar Favoritos",
      "method": "GET",
      "url": "http://localhost:3234/api/favorites?userId=user123"
    }
  ]
}
```

### **Opção 4: Navegador** (apenas GET)

Abra no navegador:

- Buscar: http://localhost:3234/api/movies/search?q=Matrix
- Detalhes: http://localhost:3234/api/movies/603
- Favoritos: http://localhost:3234/api/favorites?userId=user123

## 🔍 Rotas Disponíveis

| Método | Rota                          | Descrição          | Params/Body   |
| ------ | ----------------------------- | ------------------ | ------------- |
| GET    | `/api/movies/search`          | Buscar filmes      | `?q=termo`    |
| GET    | `/api/movies/:id`             | Detalhes do filme  | -             |
| GET    | `/api/favorites`              | Listar favoritos   | `?userId=xxx` |
| POST   | `/api/favorites`              | Adicionar favorito | JSON body     |
| DELETE | `/api/favorites/:id`          | Remover favorito   | -             |
| POST   | `/api/favorites/share`        | Compartilhar       | JSON body     |
| GET    | `/api/favorites/share/:token` | Ver compartilhados | -             |

## ⚠️ Antes de Testar

1. Certifique-se que o banco PostgreSQL está rodando na porta 5998
2. Execute as migrations do Prisma:
   ```bash
   pnpm prisma migrate dev
   ```
3. Verifique se a variável `TMDB_API_KEY` está configurada no `.env`

## 🐛 Troubleshooting

- **Erro de conexão**: Verifique se o servidor está rodando
- **Erro 400**: Verifique os parâmetros obrigatórios
- **Erro 500**: Verifique a conexão com o banco e API do TMDB
