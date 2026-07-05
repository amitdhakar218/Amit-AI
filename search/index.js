const fs = require("fs");
const path = require("path");

const dbPath = path.join(__dirname, "../database/files.json");

function loadDatabase() {
  if (!fs.existsSync(dbPath)) {
    return [];
  }

  return JSON.parse(fs.readFileSync(dbPath, "utf8"));
}

function search(query) {
  const files = loadDatabase();

  query = query.toLowerCase().trim();

  return files.filter(file =>
    file.name.toLowerCase().includes(query) ||
    file.path.toLowerCase().includes(query)
  );
}

module.exports = {
  search
};
