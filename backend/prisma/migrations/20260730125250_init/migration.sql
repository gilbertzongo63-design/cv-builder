-- CreateTable
CREATE TABLE "Cv" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL DEFAULT 'Mon CV',
    "templateId" TEXT NOT NULL DEFAULT 'modern',
    "themeId" TEXT NOT NULL DEFAULT 'blue',
    "hasPhoto" BOOLEAN NOT NULL DEFAULT false,
    "photoUrl" TEXT,
    "data" JSONB NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Cv_pkey" PRIMARY KEY ("id")
);
