import { writeFileSync } from "fs";
import { blogPosts } from "../lib/data";

const esc = (s: string) => s.replace(/'/g, "''");

const values = blogPosts
  .map((p) => {
    const content = JSON.stringify(p.content).replace(/'/g, "''");
    return `  (gen_random_uuid()::text, '${p.slug}', '${esc(p.title)}', '${esc(p.category)}', '${esc(p.readTime)}', '${esc(p.image)}', '${esc(p.excerpt)}', '${content}'::jsonb, true, now(), now())`;
  })
  .join(",\n");

const sql = `-- ============================================================================
--  HUX EXPED — seed blog posts into production (paste into Neon SQL Editor).
--  Safe to run once; ON CONFLICT (slug) DO NOTHING skips any that already exist.
-- ============================================================================
INSERT INTO "BlogPost" (id, slug, title, category, "readTime", image, excerpt, content, published, "createdAt", "updatedAt")
VALUES
${values}
ON CONFLICT (slug) DO NOTHING;
`;

writeFileSync("prisma/prod-blogs.sql", sql);
console.log("wrote prisma/prod-blogs.sql with", blogPosts.length, "posts");
