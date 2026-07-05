const learning = require("../learning");
const memory = require("../memory");
const { detectIntent } = require("../intents");
const context = require("../context");
const conversation = require("../conversation");
const chatMemory = require("../chatMemory");
const contextResolver = require("../contextResolver");

// =========================
// ADVANCED MEMORY SYSTEM
// =========================
const memoryBuffer = [];

function addToMemory(text) {
    memoryBuffer.push(text);

    if (memoryBuffer.length > 6) {
        memoryBuffer.shift();
    }
}

function getMemory() {
    return memoryBuffer.join(" | ");
}

// =========================
// CHAT HISTORY CONTEXT BUILDER
// =========================
function buildContext(text) {

    const recent = getMemory();

    return {
        input: text,
        recentContext: recent,
        time: new Date().toISOString()
    };
}

// =========================
// SMART THINKING ENGINE
// =========================
function smartThink(text) {

    const t = text.toLowerCase();

    if (t.includes("what")) {
        return "🤔 Let me understand your question first...";
    }

    if (t.includes("why")) {
        return "🧠 That's a deep question. Thinking...";
    }

    if (t.includes("how")) {
        return "🔧 I will try to guide you step by step.";
    }

    if (t.includes("help")) {
        return "🤖 I am here to help you.";
    }

    return null;
}

// =========================
// MAIN BRAIN
// =========================
function reply(text) {

    chatMemory.addMessage("user", text);

    addToMemory(text);

    const learned = learning.learn(text);

    if (learned !== "🤔 Nothing to learn.") {
        return learned;
    }

    const intent = detectIntent(text);

    const ctx = buildContext(text);

    const smart = smartThink(text);

    if (smart) return smart;

    // =========================
    // CONTEXT RESOLVER
    // =========================

    const ref = contextResolver.resolve(text);

    if (ref.type === "reference" && ref.value) {
        return `🧠 I think you are referring to: ${ref.value}`;
    }

    // GREETING
    if (intent === "greeting") {
        return `👋 Hello Amit!\n\nI remember: ${ctx.recentContext}`;
    }

    // IDENTITY
    if (intent === "identity") {
        return "🤖 I am Amit AI (upgraded brain system).";
    }

    // USER INFO
    if (intent === "identity_question") {

        const name = memory.recall("name");
        const city = memory.recall("city");

        const formattedName =
            name && !name.startsWith("❌")
                ? name.charAt(0).toUpperCase() + name.slice(1)
                : "Unknown";

        return `🤖 You are ${formattedName}, from ${city}\n\nContext: ${ctx.recentContext}`;
    }

    // LAST MESSAGE
    if (intent === "last_message") {

        const last = chatMemory.getLastUserMessage();

        if (last) {
            return `🧠 Your last message was: ${last}`;
        }

        return "🤖 No previous message found.";
    }

    // SAVE NAME
    if (intent === "remember_name") {

        const name = text
            .replace("my name is", "")
            .replace("मेरा नाम", "")
            .trim();

        memory.remember("name", name);
        context.setContext("name", name);
        conversation.updateConversation("lastName", name);

        return `✅ Name saved: ${name}`;
    }

    // SAVE CITY
    if (intent === "remember_city") {

        const city = text
            .replace("my city is", "")
            .replace("मैं", "")
            .replace("में रहता हूँ", "")
            .replace("में रहता", "")
            .trim();

        memory.remember("city", city);
        context.setContext("city", city);
        conversation.updateConversation("lastCity", city);

        return `✅ City saved: ${city}`;
    }

    // DEFAULT
    return `🤖 I am analyzing your message...

"${text}"

Context: ${ctx.recentContext}`;
}

module.exports = {
    reply
};
