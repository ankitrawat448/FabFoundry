import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import { Pool } from 'pg'

declare global {
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined
}

function createPrismaClient(): PrismaClient {
  const databaseUrl = process.env.DATABASE_URL

  if (!databaseUrl) {
    // Return a no-op proxy during build when DB is unavailable
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return new Proxy({} as PrismaClient, {
      get: () => () => Promise.resolve(null),
    })
  }

  const pool = new Pool({ connectionString: databaseUrl })
  const adapter = new PrismaPg(pool)
  return new PrismaClient({ adapter } as any) // eslint-disable-line @typescript-eslint/no-explicit-any
}

export const prisma: PrismaClient = globalThis.prisma ?? createPrismaClient()

if (process.env.NODE_ENV !== 'production') globalThis.prisma = prisma

export default prisma
