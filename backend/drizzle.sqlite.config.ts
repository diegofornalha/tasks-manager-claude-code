import { defineConfig } from 'drizzle-kit'

export default defineConfig({
  dialect: 'sqlite',
  out: './src/db/migrations-sqlite',
  schema: './src/db/schema/**',
  dbCredentials: {
    url: './local.db',
  }
})