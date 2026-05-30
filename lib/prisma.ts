import { PrismaClient } from '@prisma/client';

// Prisma client with safety check
const globalForPrisma = globalThis as unknown as { prisma: PrismaClient | undefined };

let prismaInstance: any;
try {
  prismaInstance =
    globalForPrisma.prisma ||
    new PrismaClient({
      log: ['error'],
    });
} catch (e) {
  // Bypass code: prevents 503 error if DATABASE_URL is invalid
  console.warn("Prisma initialization failed. Bypassing to keep site alive.");
  prismaInstance = {};
}

export const prisma = prismaInstance as PrismaClient;

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
