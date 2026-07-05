const fs = require("fs");
const path = require("path");

const memoryFile = path.join(__dirname, "memory.json");

let memory = {};

// Memory Load
if (fs.existsSync(memoryFile)) {
  try {
    memory = JSON.parse(fs.readFileSync(memoryFile, "utf8"));
  } catch (err) {
    memory = {};
  }
}

// Save Memory
function saveMemory() {
  fs.writeFileSync(
    memoryFile,
    JSON.stringify(memory, null, 2),
    "utf8"
  );
}

// Remember
function remember(key, value) {
  memory[key] = value;
  saveMemory();
  return "✅ Remembered permanently.";
}

// Recall
function recall(key) {
  if (memory[key]) {
    return memory[key];
  }

  return "❌ I don't know.";
}

module.exports = {
  remember,
  recall
};
