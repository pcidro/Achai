-- AlterEnum
ALTER TYPE "ROLE" ADD VALUE 'SUPER_ADMIN';

-- AlterTable
ALTER TABLE "users" ADD COLUMN     "supermarketId" TEXT;

-- AddForeignKey
ALTER TABLE "users" ADD CONSTRAINT "users_supermarketId_fkey" FOREIGN KEY ("supermarketId") REFERENCES "Supermarket"("id") ON DELETE CASCADE ON UPDATE CASCADE;
