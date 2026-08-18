-- Add pdf attachment fields to BlogPost
ALTER TABLE "BlogPost" ADD COLUMN "pdfUrl" TEXT;
ALTER TABLE "BlogPost" ADD COLUMN "pdfName" TEXT;