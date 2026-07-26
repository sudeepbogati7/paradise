-- CreateEnum
CREATE TYPE "JourneyCountry" AS ENUM ('Bhutan', 'Tibet');

-- CreateTable
CREATE TABLE "JourneyPackage" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "country" "JourneyCountry" NOT NULL,
    "name" TEXT NOT NULL,
    "kicker" TEXT NOT NULL,
    "region" TEXT NOT NULL,
    "days" TEXT NOT NULL,
    "price" TEXT NOT NULL,
    "hero" TEXT NOT NULL,
    "gallery" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "lead" TEXT NOT NULL,
    "overview" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "facts" JSONB NOT NULL,
    "highlights" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "included" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "bestTime" TEXT NOT NULL,
    "mapImage" TEXT,
    "mapNote" TEXT,
    "approach" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "permits" JSONB,
    "safety" JSONB,
    "featured" BOOLEAN NOT NULL DEFAULT false,
    "published" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "JourneyPackage_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "JourneyDay" (
    "id" TEXT NOT NULL,
    "packageId" TEXT NOT NULL,
    "order" INTEGER NOT NULL,
    "day" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "text" TEXT NOT NULL,
    "note" TEXT,

    CONSTRAINT "JourneyDay_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "JourneyPackage_slug_key" ON "JourneyPackage"("slug");

-- CreateIndex
CREATE INDEX "JourneyPackage_country_idx" ON "JourneyPackage"("country");

-- CreateIndex
CREATE INDEX "JourneyPackage_published_idx" ON "JourneyPackage"("published");

-- CreateIndex
CREATE INDEX "JourneyDay_packageId_idx" ON "JourneyDay"("packageId");

-- AddForeignKey
ALTER TABLE "JourneyDay" ADD CONSTRAINT "JourneyDay_packageId_fkey" FOREIGN KEY ("packageId") REFERENCES "JourneyPackage"("id") ON DELETE CASCADE ON UPDATE CASCADE;
