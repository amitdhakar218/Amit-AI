const fs = require("fs");
const path = require("path");
const fg = require("fast-glob");

async function scan() {
    console.log("🔍 मोबाइल स्कैन हो रहा है...\n");

    const root = "/storage/emulated/0";

    const files = await fg("**/*", {
        cwd: root,
        absolute: true,
        onlyFiles: true,
        ignore: [
            "Android/**"
        ]
    });

    const database = [];

    for (const file of files) {
        try {
            const stat = fs.statSync(file);

            database.push({
                name: path.basename(file),
                path: file,
                extension: path.extname(file).toLowerCase(),
                size: stat.size,
                modified: stat.mtime
            });

        } catch (e) {}
    }

    const dbPath = path.join(__dirname, "../database/files.json");

    fs.writeFileSync(
        dbPath,
        JSON.stringify(database, null, 2)
    );

    console.log("✅ Database बन गई");
    console.log("📂 Total Files:", database.length);
    console.log("💾 Saved:", dbPath);
}

scan();
