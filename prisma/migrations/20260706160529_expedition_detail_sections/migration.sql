-- AlterTable
ALTER TABLE "Expedition" ADD COLUMN     "approach" TEXT[] DEFAULT ARRAY[]::TEXT[],
ADD COLUMN     "permits" JSONB,
ADD COLUMN     "safety" JSONB,
ADD COLUMN     "seasons" JSONB;
