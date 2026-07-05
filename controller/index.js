const brain = require("../brain");
const tools = require("../tools");
const agent = require("../agent");
const pdf = require("../pdf");
const vision = require("../vision");
const voice = require("../voice");
const llm = require("../llm");
const memory = require("../memory");

// =========================
// MASTER AI CONTROLLER
// =========================

async function handle(input) {

    console.log("🧠 Controller received:", input);

    // 1. Try Brain first
    const brainReply = brain.reply(input);
    if (brainReply && brainReply !== "🤖 I am analyzing your message...") {
        return { source: "brain", reply: brainReply };
    }

    // 2. Tool system
    const toolResult = tools.useTool(input);
    if (toolResult && toolResult.type !== "none") {
        return { source: "tools", result: toolResult };
    }

    // 3. Agent system
    const agentResult = await agent.execute(input);
    if (agentResult && agentResult.type === "agent_result") {
        return { source: "agent", result: agentResult };
    }

    // 4. Vision (image path detection)
    if (input.includes(".jpg") || input.includes(".png")) {
        const res = await vision.analyzeImage(input);
        return { source: "vision", result: res };
    }

    // 5. PDF system
    if (input.includes(".pdf")) {
        const res = await pdf.readPDF(input);
        return { source: "pdf", result: res };
    }

    // 6. LLM fallback (REAL BRAIN)
    const llmResult = await llm.chat(input, memory);
    return { source: "llm", result: llmResult };
}

module.exports = {
    handle
};
