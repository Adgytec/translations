import fs from "node:fs";
import path from "node:path";

export const REPO = "Adgytec/translations@main";
export const REPO_ROOT = path.resolve(".");
export const TRANSLATIONS_DIR = path.join(REPO_ROOT, "src");

/**
 * Return all locale directory names under `src/`.
 */
export function getLanguageFolders(): string[] {
    if (!fs.existsSync(TRANSLATIONS_DIR)) {
        console.warn(`⚠️ Directory not found: ${TRANSLATIONS_DIR}`);
        return [];
    }

    return fs
        .readdirSync(TRANSLATIONS_DIR, { withFileTypes: true })
        .filter((dirent) => dirent.isDirectory())
        .map((dirent) => dirent.name);
}

/**
 * Recursively collect relative file paths (forward-slash normalized) under `dir`.
 * When `extension` is provided, only files ending with that suffix are returned.
 */
export function getAllFiles(
    dir: string,
    extension?: string,
    base = ""
): string[] {
    let results: string[] = [];

    const list = fs.readdirSync(dir, { withFileTypes: true });

    for (const item of list) {
        const fullPath = path.join(dir, item.name);
        const relativePath = path.join(base, item.name);

        if (item.isDirectory()) {
            results = results.concat(
                getAllFiles(fullPath, extension, relativePath)
            );
        } else if (
            item.isFile() &&
            (!extension || item.name.endsWith(extension))
        ) {
            results.push(relativePath.replace(/\\/g, "/"));
        }
    }

    return results;
}

/**
 * Purge a single repository-relative path from jsDelivr's CDN cache.
 */
export async function purgeCache(filePath: string): Promise<boolean> {
    const purgeUrl = `https://purge.jsdelivr.net/gh/${REPO}/${filePath}`;

    try {
        const response = await fetch(purgeUrl);
        const text = await response.text();

        if (response.ok) {
            console.log(`✓ Purged: ${filePath}`);
            console.log(text);
            return true;
        }

        console.error(`❌ Failed: ${filePath}`);
        console.error(text);
        return false;
    } catch (error) {
        console.error(`❌ Network error: ${filePath}`, error);
        return false;
    }
}
