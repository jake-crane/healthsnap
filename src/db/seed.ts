import "./load-env";
import { db } from "./index";
import { testTypes } from "./schema";
import { defaultTestTypes } from "./seed-data";

async function main() {
  console.log(`Seeding ${defaultTestTypes.length} test types...`);
  await db
    .insert(testTypes)
    .values([...defaultTestTypes])
    .onConflictDoNothing({ target: testTypes.key });
  console.log("Done.");
}

main().then(() => process.exit(0));
