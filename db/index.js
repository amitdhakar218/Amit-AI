const fs = require("fs");
const path = require("path");

// =========================
// SIMPLE AI MEMORY DB (TERMUX SAFE)
// =========================

const dbFile = path.join(__dirname, "memory.json");

// init file if not exists
if (!fs.existsSync(dbFile)) {
    fs.writeFileSync(dbFile, JSON.stringify({}));
}

// load memory
function load() {
    return JSON.parse(fs.readFileSync(dbFile, "utf8"));
}

// save memory
function save(data) {
    fs.writeFileSync(dbFile, JSON.stringify(data, null, 2));
}

// =========================
// SET MEMORY
// =========================
function setMemory(key, value) {
    const db = load();
    db[key] = value;
    save(db);
    return { key, value };
}

// =========================
// GET MEMORY
// =========================
function getMemory(key) {
    const db = load();
    return db[key] || null;
}

// =========================
// GET ALL MEMORY
// =========================
function getAllMemory() {
    return load();
}

module.exports = {
    setMemory,
    getMemory,
    getAllMemory
};
