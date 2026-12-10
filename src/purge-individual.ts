import fs from "node:fs";
import path from "node:path";
import {
    getAllFiles,
    getLanguageFolders,
    purgeCache,
    REPO_ROOT,
    TRANSLATIONS_DIR,
} from "./purge-utils";

const USAGE = `Usage: npm run purge:individual -- [--locale] [--dir] <path...>

Flags:
  --locale    Resolve path(s) from each locale root (src/<lang>/) across all locales.
              Without --locale, path(s) are resolved from the repository root.
  --dir       Treat path(s) as directories and recursively purge all files inside.
              Without --dir, path(s) must point to files.

Examples:
  npm run purge:individual -- types/i18n.d.ts
  npm run purge:individual -- src/en/accounts/core.json
  npm run purge:individual -- --locale accounts/core.json
  npm run purge:individual -- --dir types
  npm run purge:individual -- --locale --dir accounts`;

/**
 * Verify that `candidatePath` does not escape `baseDir`.
 */
function isWithinDir(
    baseDir: string,
    candidatePath: string,
    allowRoot: boolean
): boolean {
    const relative = path.relative(baseDir, candidatePath);
    if (!allowRoot && relative === "") {
        return false;
    }
    return !relative.startsWith("..") && !path.isAbsolute(relative);
}

/**
 * Resolve a target inside `baseDir` and collect repository-relative purge paths.
 */
function collectPathsForBase(
    baseDir: string,
    target: string,
    isDir: boolean
): { status: "ok" | "missing" | "wrong-type" | "outside"; paths: string[] } {
    const fullPath = path.resolve(baseDir, target);
    if (!isWithinDir(baseDir, fullPath, isDir)) {
        return { status: "outside", paths: [] };
    }

    if (!fs.existsSync(fullPath)) {
        return { status: "missing", paths: [] };
    }

    const stat = fs.statSync(fullPath);

    if (isDir) {
        if (!stat.isDirectory()) {
            return { status: "wrong-type", paths: [] };
        }
        const repoPrefix = path
            .relative(REPO_ROOT, fullPath)
            .replace(/\\/g, "/");
        const files = getAllFiles(fullPath);
        return {
            status: "ok",
            paths: files.map((file) =>
                repoPrefix ? `${repoPrefix}/${file}` : file
            ),
        };
    }

    if (!stat.isFile()) {
        return { status: "wrong-type", paths: [] };
    }

    const repoRelative = path.relative(REPO_ROOT, fullPath).replace(/\\/g, "/");
    return { status: "ok", paths: [repoRelative] };
}

function resolveRootTargets(
    targets: string[],
    isDir: boolean
): string[] | null {
    const pathsToPurge: string[] = [];
    let hasError = false;

    for (const target of targets) {
        const result = collectPathsForBase(REPO_ROOT, target, isDir);

        if (result.status === "outside") {
            console.error(`❌ Path escapes repository root: ${target}`);
            hasError = true;
        } else if (result.status === "missing") {
            console.error(
                `❌ ${isDir ? "Directory" : "File"} not found: ${target}`
            );
            hasError = true;
        } else if (result.status === "wrong-type") {
            console.error(
                isDir
                    ? `❌ Target is a file (omit --dir to purge a single file): ${target}`
                    : `❌ Target is a directory (pass --dir to purge a directory): ${target}`
            );
            hasError = true;
        } else if (result.paths.length === 0) {
            console.warn(`⚠️ No files found in directory: ${target}`);
        } else {
            pathsToPurge.push(...result.paths);
        }
    }

    return hasError ? null : pathsToPurge;
}

function resolveLocaleTargets(
    targets: string[],
    isDir: boolean,
    langFolders: string[]
): string[] | null {
    const pathsToPurge: string[] = [];
    let hasError = false;

    for (const target of targets) {
        const matchedLocales: string[] = [];
        const wrongTypeLocales: string[] = [];
        let escapedLocale = false;

        for (const lang of langFolders) {
            const langDir = path.join(TRANSLATIONS_DIR, lang);
            const result = collectPathsForBase(langDir, target, isDir);

            if (result.status === "outside") {
                console.error(
                    `❌ Path escapes locale root (${lang}): ${target}`
                );
                hasError = true;
                escapedLocale = true;
                break;
            }
            if (result.status === "wrong-type") {
                wrongTypeLocales.push(lang);
            } else if (result.status === "ok") {
                matchedLocales.push(lang);
                pathsToPurge.push(...result.paths);
            }
        }

        if (escapedLocale) {
            continue;
        }

        if (wrongTypeLocales.length > 0 && matchedLocales.length === 0) {
            console.error(
                isDir
                    ? `❌ Target is a file in [${wrongTypeLocales.join(", ")}] (omit --dir to purge a file): ${target}`
                    : `❌ Target is a directory in [${wrongTypeLocales.join(", ")}] (pass --dir to purge a directory): ${target}`
            );
            hasError = true;
        } else if (matchedLocales.length === 0) {
            console.error(
                `❌ ${isDir ? "Directory" : "File"} not found in any locale (${langFolders.join(", ")}): ${target}`
            );
            hasError = true;
        } else if (matchedLocales.length < langFolders.length) {
            const missingLocales = langFolders.filter(
                (lang) => !matchedLocales.includes(lang)
            );
            console.warn(
                `⚠️ Missing in locale(s) [${missingLocales.join(", ")}]: ${target}`
            );
        }
    }

    return hasError ? null : pathsToPurge;
}

async function run() {
    const args = process.argv.slice(2);

    if (args.includes("--help") || args.includes("-h")) {
        console.log(USAGE);
        return;
    }

    let useLocale = false;
    let isDir = false;
    const targets: string[] = [];

    for (const arg of args) {
        if (arg === "--locale") {
            useLocale = true;
        } else if (arg === "--dir") {
            isDir = true;
        } else if (arg.startsWith("-")) {
            console.error(`❌ Unknown option: ${arg}\n\n${USAGE}`);
            process.exitCode = 1;
            return;
        } else {
            targets.push(arg);
        }
    }

    if (targets.length === 0) {
        console.error(
            `❌ Please specify at least one ${isDir ? "directory" : "file"}.\n\n${USAGE}`
        );
        process.exitCode = 1;
        return;
    }

    let resolvedPaths: string[] | null = null;

    if (useLocale) {
        const langFolders = getLanguageFolders();
        if (langFolders.length === 0) {
            process.exitCode = 1;
            return;
        }
        resolvedPaths = resolveLocaleTargets(targets, isDir, langFolders);
    } else {
        resolvedPaths = resolveRootTargets(targets, isDir);
    }

    if (!resolvedPaths || resolvedPaths.length === 0) {
        process.exitCode = 1;
        return;
    }

    const uniquePaths = Array.from(new Set(resolvedPaths));

    console.log(
        `🚀 Purging ${uniquePaths.length} file(s) from jsDelivr cache...\n`
    );

    const results = await Promise.all(uniquePaths.map(purgeCache));
    if (results.some((ok) => !ok)) {
        process.exitCode = 1;
        return;
    }

    console.log(
        "\n✅ CDN Purge complete. Changes should reflect globally within minutes."
    );
}

run();
