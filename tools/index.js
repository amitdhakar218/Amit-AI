const fs = require("fs");

// =========================
// CALCULATOR TOOL
// =========================
function calculator(expression) {
    try {
        const result = eval(expression);
        return {
            type: "calculator",
            input: expression,
            result
        };
    } catch (err) {
        return {
            type: "error",
            message: "Invalid expression"
        };
    }
}

// =========================
// FILE READER TOOL
// =========================
function readFile(filePath) {
    try {
        const data = fs.readFileSync(filePath, "utf8");
        return {
            type: "file",
            content: data
        };
    } catch (err) {
        return {
            type: "error",
            message: err.message
        };
    }
}

// =========================
// SMART TOOL ROUTER
// =========================
function useTool(text) {
    const t = text.toLowerCase();

    // Calculator detect
    if (t.includes("+") || t.includes("-") || t.includes("*") || t.includes("/")) {
        return calculator(text);
    }

    // File read detect
    if (t.startsWith("read file")) {
        const path = text.replace("read file", "").trim();
        return readFile(path);
    }

    return {
        type: "none",
        message: "No tool matched"
    };
}

module.exports = {
    calculator,
    readFile,
    useTool
};
