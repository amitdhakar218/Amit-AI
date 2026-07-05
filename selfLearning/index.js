const fs = require("fs");
const path = require("path");

const learningFile = path.join(__dirname, "learned.json");

// Load learned data
let learned = {};

if (fs.existsSync(learningFile)) {
    try {
        learned = JSON.parse(fs.readFileSync(learningFile, "utf8"));
    } catch (e) {
        learned = {};
    }
}

// =========================
// SAVE EXPERIENCE
// =========================
function learn(input, output) {
    const key = input.toLowerCase();

    learned[key] = {
        input,
        output,
        count: (learned[key]?.count || 0) + 1,
        lastUsed: new Date().toISOString()
    };

    fs.writeFileSync(learningFile, JSON.stringify(learned, null, 2));

    return {
        status: "learned",
        key
    };
}

// =========================
// RECALL LEARNING
// =========================
function recall(input) {
    const key = input.toLowerCase();

    if (learned[key]) {
        return {
            found: true,
            data: learned[key]
        };
    }

    return {
        found: false
    };
}

// =========================
// SMART RESPONSE (SELF IMPROVING)
// =========================
function respond(input) {
    const memory = recall(input);

    if (memory.found) {
        return memory.data.output;
    }

    return null;
}

module.exports = {
    learn,
    recall,
    respond
};
