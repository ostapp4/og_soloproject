/*
  Warnings:

  - A unique constraint covering the columns `[newsId,author,text]` on the table `Comment` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[title,date]` on the table `News` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Comment_newsId_author_text_key" ON "public"."Comment"("newsId", "author", "text");

-- CreateIndex
CREATE UNIQUE INDEX "News_title_date_key" ON "public"."News"("title", "date");
