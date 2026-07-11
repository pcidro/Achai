/*
  Warnings:

  - A unique constraint covering the columns `[supermarketId,name]` on the table `Category` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `supermarketId` to the `Category` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "Category_name_key";

-- AlterTable
ALTER TABLE "Category" ADD COLUMN     "supermarketId" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Category_supermarketId_name_key" ON "Category"("supermarketId", "name");

-- AddForeignKey
ALTER TABLE "Category" ADD CONSTRAINT "Category_supermarketId_fkey" FOREIGN KEY ("supermarketId") REFERENCES "Supermarket"("id") ON DELETE CASCADE ON UPDATE CASCADE;
