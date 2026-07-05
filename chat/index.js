const readline = require("readline");
const router = require("../router");

// =========================
// LIVE CHAT SYSTEM (REAL TIME AI)
// =========================

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("🤖 Amit AI Live Chat Started");
console.log("Type 'exit' to stop\n");

function ask() {
    rl.question("You: ", async (input) => {

        if (input.toLowerCase() === "exit") {
            console.log("👋 AI Chat Closed");
            process.exit(0);
        }

        try {
            const response = await router.handle(input);

            console.log("\n🤖 AI:");
            console.log(JSON.stringify(response, null, 2));
            console.log("");

        } catch (err) {
            console.log("❌ Error:", err.message);
        }

        ask(); // loop again
    });
}

ask();
