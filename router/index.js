const brain = require("../brain");
const tools = require("../tools");
const agent = require("../agent");
const llm = require("../llm");
const memory = require("../memory");

// =========================
// UNIFIED AI ROUTER
// =========================

async function handle(input) {

    console.log("🧠 Router received:", input);

    const brainReply = brain.reply(input);

    if (brainReply && typeof brainReply === "string") {
        if (!brainReply.includes("analyzing")) {
            return {
                source: "brain",
                reply: brainReply
            };
        }
    }

    const toolResult =
        tools?.useTool ? tools.useTool(input) : null;

    if (toolResult && toolResult.type !== "none") {
        return {
            source: "tools",
            result: toolResult
        };
    }

    const agentResult =
        agent?.execute ? await agent.execute(input) : null;

    if (agentResult && agentResult.type === "agent_result") {
        return {
            source: "agent",
            result: agentResult
        };
    }

    const context = JSON.stringify(memory || {});

    const llmResult =
        llm?.chat
            ? await llm.chat(input, context)
            : { error: "LLM not found" };

    return {
        source: "llm",
        result: llmResult
    };
}

// API compatibility
async function ask(input) {
    return await handle(input);
}

module.exports = {
    handle,
    ask
};
