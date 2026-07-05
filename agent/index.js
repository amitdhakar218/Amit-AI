const tools = require("../tools");
const search = require("../search");
const pdf = require("../pdf");
const vision = require("../vision");

// =========================
// SIMPLE PLANNER (AI AGENT BRAIN)
// =========================
function planTask(input) {
    const text = input.toLowerCase();

    let steps = [];

    // FILE SEARCH TASK
    if (text.includes("file") || text.includes("resume")) {
        steps.push({
            action: "search_file",
            query: input
        });
    }

    // PDF TASK
    if (text.includes("pdf")) {
        steps.push({
            action: "read_pdf",
            query: input
        });
    }

    // CALCULATION
    if (text.includes("+") || text.includes("-") || text.includes("*") || text.includes("/")) {
        steps.push({
            action: "calculate",
            query: input
        });
    }

    // IMAGE TASK
    if (text.includes("image") || text.includes("photo")) {
        steps.push({
            action: "vision",
            query: input
        });
    }

    return steps;
}

// =========================
// EXECUTE TASKS
// =========================
async function execute(input) {
    const steps = planTask(input);

    if (steps.length === 0) {
        return {
            type: "agent",
            message: "No task detected"
        };
    }

    let results = [];

    for (const step of steps) {

        if (step.action === "search_file") {
            const res = search.search(step.query);
            results.push({ action: "search_file", result: res });
        }

        if (step.action === "calculate") {
            const res = tools.calculator(step.query);
            results.push({ action: "calculate", result: res });
        }

        if (step.action === "read_pdf") {
            const res = await pdf.readPDF(step.query);
            results.push({ action: "pdf", result: res });
        }

        if (step.action === "vision") {
            const res = await vision.analyzeImage(step.query);
            results.push({ action: "vision", result: res });
        }
    }

    return {
        type: "agent_result",
        steps,
        results
    };
}

module.exports = {
    execute,
    planTask
};
