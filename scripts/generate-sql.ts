import fs from "fs";

async function main() {
    const content = fs.readFileSync("prisma/seedJourneys.ts", "utf-8");
    const match = content.match(/const journeys:[\s\S]*?=\s*(\[[\s\S]*?\]);\s*(?:\n|$)/);
    if (!match) {
        console.error("Could not find journeys array in seedJourneys.ts");
        process.exit(1);
    }
    
    let arrayStr = match[1];
    const journeys = eval("(" + arrayStr + ")");

    let sql = "-- Seed Data for JourneyPackage and JourneyDay\n\n";

    let packageIdCounter = 1;
    let dayIdCounter = 1;

    for (const j of journeys) {
        const id = "jp_bh_tb_" + (packageIdCounter++);
        
        const gallery = j.gallery ? "ARRAY[" + j.gallery.map((g: string) => "'" + g + "'").join(", ") + "]::TEXT[]" : "ARRAY[]::TEXT[]";
        const overview = j.overview ? "ARRAY[" + j.overview.map((o: string) => "'" + o.replace(/'/g, "''") + "'").join(", ") + "]::TEXT[]" : "ARRAY[]::TEXT[]";
        const highlights = j.highlights ? "ARRAY[" + j.highlights.map((h: string) => "'" + h.replace(/'/g, "''") + "'").join(", ") + "]::TEXT[]" : "ARRAY[]::TEXT[]";
        const included = j.included ? "ARRAY[" + j.included.map((i: string) => "'" + i.replace(/'/g, "''") + "'").join(", ") + "]::TEXT[]" : "ARRAY[]::TEXT[]";
        const facts = JSON.stringify(j.facts).replace(/'/g, "''");

        sql += "INSERT INTO \"JourneyPackage\" (\"id\", \"slug\", \"country\", \"name\", \"kicker\", \"region\", \"days\", \"price\", \"hero\", \"gallery\", \"lead\", \"overview\", \"facts\", \"highlights\", \"included\", \"bestTime\", \"featured\", \"published\", \"createdAt\", \"updatedAt\") VALUES \n";
        sql += "('" + id + "', '" + j.slug + "', '" + j.country + "', '" + j.name.replace(/'/g, "''") + "', '" + j.kicker.replace(/'/g, "''") + "', '" + j.region.replace(/'/g, "''") + "', '" + j.days.replace(/'/g, "''") + "', '" + j.price.replace(/'/g, "''") + "', '" + j.hero.replace(/'/g, "''") + "', " + gallery + ", '" + j.lead.replace(/'/g, "''") + "', " + overview + ", '" + facts + "'::JSONB, " + highlights + ", " + included + ", '" + j.bestTime.replace(/'/g, "''") + "', false, true, NOW(), NOW()) ON CONFLICT (\"slug\") DO NOTHING;\n";

        for (let i = 0; i < j.itinerary.length; i++) {
            const day = j.itinerary[i];
            const dayId = "jd_bh_tb_" + (dayIdCounter++);
            sql += "INSERT INTO \"JourneyDay\" (\"id\", \"packageId\", \"order\", \"day\", \"title\", \"text\") VALUES \n";
            sql += "('" + dayId + "', '" + id + "', " + i + ", '" + day.day.replace(/'/g, "''") + "', '" + day.title.replace(/'/g, "''") + "', '" + day.text.replace(/'/g, "''") + "');\n";
        }
        
        sql += "\n";
    }

    fs.writeFileSync("seed_journeys.sql", sql);
    console.log("Successfully generated seed_journeys.sql");
}

main().catch(console.error);
