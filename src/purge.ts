import path from "node:path";
import {
    getAllFiles,
    getLanguageFolders,
    purgeCache,
    TRANSLATIONS_DIR,
} from "./purge-utils";

async function run() {
    console.log("🚀 Starting jsDelivr cache purge...\n");

    // 1. Purge generated types
    await purgeCache("types/i18n.d.ts");

    // 2. Find all language folders
    const langFolders = getLanguageFolders();
    if (langFolders.length === 0) {
        return;
    }

    const allTasks: Promise<boolean>[] = [];

    for (const lang of langFolders) {
        const langPath = path.join(TRANSLATIONS_DIR, lang);

        // 🔥 Get ALL nested JSON files
        const files = getAllFiles(langPath, ".json");

        for (const file of files) {
            const filePath = `src/${lang}/${file}`;

            // 👉 push instead of await (parallel execution)
            allTasks.push(purgeCache(filePath));
        }
    }

    // ⚡ Run all purges in parallel
    await Promise.all(allTasks);

    console.log(
        "\n✅ CDN Purge complete. Changes should reflect globally within minutes."
    );
}

run();
