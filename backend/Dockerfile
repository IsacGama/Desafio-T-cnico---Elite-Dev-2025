# Dockerfile multi-arquitetura para Backend (Node.js + Express + Prisma)
FROM node:20-alpine AS base

# Instalar pnpm
RUN corepack enable && corepack prepare pnpm@latest --activate

WORKDIR /app

# Copiar arquivos de dependências
COPY package.json pnpm-lock.yaml ./
COPY prisma ./prisma

# Instalar todas as dependências
RUN pnpm install --frozen-lockfile

# Copiar código fonte
COPY . .

# Gerar Prisma Client
RUN pnpm prisma generate

# Expor porta
EXPOSE 3000

# Comando para executar migrações e iniciar o servidor
CMD ["sh", "-c", "pnpm prisma migrate deploy && node src/index.js"]
