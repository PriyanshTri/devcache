import { Pool } from 'pg'
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '@/generated/prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

function createPrismaClient() {
  const connectionString = process.env.DATABASE_URL

  if (!connectionString) {
    if (process.env.NEXT_PUBLIC_DEMO_MODE === 'true') {
      // Demo mode never queries the database; the pool is only constructed
      // so modules that import `prisma` don't throw at import time.
      const pool = new Pool({
        connectionString: 'postgresql://demo:demo@localhost:5432/devcache_demo',
      })
      return new PrismaClient({ adapter: new PrismaPg(pool) })
    }
    throw new Error('DATABASE_URL environment variable is not set')
  }

  const pool = new Pool({ connectionString })
  const adapter = new PrismaPg(pool)

  return new PrismaClient({ adapter })
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient()

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma
}
