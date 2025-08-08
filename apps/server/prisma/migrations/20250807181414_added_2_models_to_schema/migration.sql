/*
  Warnings:

  - You are about to drop the `Graphics` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `NationalIndicator` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `StockCrypto` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `User` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `content` to the `News` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."News" ADD COLUMN     "content" TEXT NOT NULL;

-- DropTable
DROP TABLE "public"."Graphics";

-- DropTable
DROP TABLE "public"."NationalIndicator";

-- DropTable
DROP TABLE "public"."StockCrypto";

-- DropTable
DROP TABLE "public"."User";

-- CreateTable
CREATE TABLE "public"."Comment" (
    "id" SERIAL NOT NULL,
    "newsId" INTEGER NOT NULL,
    "author" TEXT NOT NULL,
    "text" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Comment_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."Comment" ADD CONSTRAINT "Comment_newsId_fkey" FOREIGN KEY ("newsId") REFERENCES "public"."News"("id") ON DELETE CASCADE ON UPDATE CASCADE;
