-- DropForeignKey
ALTER TABLE "public"."Comment" DROP CONSTRAINT "Comment_newsId_fkey";

-- DropIndex
DROP INDEX "public"."Comment_newsId_author_text_key";

-- DropIndex
DROP INDEX "public"."News_title_date_key";

-- AlterTable
ALTER TABLE "public"."News" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- CreateIndex
CREATE INDEX "Comment_newsId_idx" ON "public"."Comment"("newsId");

-- AddForeignKey
ALTER TABLE "public"."Comment" ADD CONSTRAINT "Comment_newsId_fkey" FOREIGN KEY ("newsId") REFERENCES "public"."News"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
