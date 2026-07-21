// One-off data fix: the `kanchenjunga` expedition row in the DB points its
// image/hero at a non-existent upload (/uploads/illustration1-94358.jpg), so
// the card renders blank. Point it back at the real local photo.
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const IMG = "/moutains/kanchenjunga.png";

try {
  const before = await prisma.expedition.findUnique({
    where: { slug: "kanchenjunga" },
    select: { slug: true, image: true, hero: true },
  });
  if (!before) {
    console.log("No expedition with slug 'kanchenjunga' found — nothing to fix.");
  } else {
    console.log("Before:", before);
    const after = await prisma.expedition.update({
      where: { slug: "kanchenjunga" },
      data: { image: IMG, hero: IMG },
      select: { slug: true, image: true, hero: true },
    });
    console.log("After: ", after);
  }
} catch (e) {
  console.error("Fix failed:", e.message);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
