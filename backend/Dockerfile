# Dockerfile multi-arquitetura para Backend (Node.js + Express + Prisma)
FROM --platform=$BUILDPLATFORM node:20-alpine AS builder

# Instalar pnpm
RUN corepack enable && corepack prepare pnpm@latest --activate

WORKDIR /app

# Copiar arquivos de dependências
COPY package.json pnpm-lock.yaml ./

# Instalar dependências
RUN pnpm install --frozen-lockfile

# Copiar código fonte
COPY . .

# Gerar Prisma Client
RUN pnpm prisma generate

# Build da aplicação (se necessário)
# RUN pnpm build

# Imagem de produção
FROM node:20-alpine AS production

# Instalar pnpm
RUN corepack enable && corepack prepare pnpm@latest --activate

WORKDIR /app

# Copiar package.json e pnpm-lock.yaml
COPY package.json pnpm-lock.yaml ./

# Instalar apenas dependências de produção
RUN pnpm install --frozen-lockfile --prod

# Copiar node_modules completo do builder (inclui Prisma Client)
COPY --from=builder /app/node_modules/.prisma ./node_modules/.prisma
COPY --from=builder /app/node_modules/@prisma ./node_modules/@prisma

# Copiar código fonte
COPY . .

# Expor porta
EXPOSE 3000

# Comando para executar migrações e iniciar o servidor
CMD ["sh", "-c", "pnpm prisma migrate deploy && node src/index.js"]
