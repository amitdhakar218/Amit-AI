const { exec } = require("child_process");
const fs = require("fs");

// =========================
// MOBILE AUTOMATION ENGINE
// =========================

function openApp(packageName) {
    try {
        exec(`am start -n ${packageName}`, (err) => {
            if (err) console.log("❌ App open error:", err.message);
        });

        return { type: "app_open", package: packageName };
    } catch (e) {
        return { type: "error", message: e.message };
    }
}

function openFile(path) {
    try {
        exec(`termux-open "${path}"`);
        return { type: "file_open", path };
    } catch (e) {
        return { type: "error", message: e.message };
    }
}

function runCommand(cmd) {
    try {
        exec(cmd);
        return { type: "command_executed", cmd };
    } catch (e) {
        return { type: "error", message: e.message };
    }
}

// =========================
// SMART MOBILE INTENT
// =========================

function handleMobileCommand(text) {
    const t = text.toLowerCase();

    // OPEN FILE
    if (t.includes("open file") || t.includes("file खोल")) {
        const path = text.split(" ").pop();
        return openFile(path);
    }

    // OPEN YOUTUBE
    if (t.includes("youtube")) {
        return openApp("com.google.android.youtube/.HomeActivity");
    }

    // OPEN CHROME
    if (t.includes("chrome")) {
        return openApp("com.android.chrome/com.google.android.apps.chrome.Main");
    }

    // RUN CUSTOM COMMAND
    if (t.startsWith("run ")) {
        const cmd = text.replace("run ", "");
        return runCommand(cmd);
    }

    return {
        type: "none",
        message: "No mobile action detected"
    };
}

module.exports = {
    handleMobileCommand
};
