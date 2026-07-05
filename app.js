const controller = require("./controller");

// =========================
// MAIN AI ENTRY POINT
// =========================

async function startAI() {

    console.log("🚀 Amit AI Starting...");
    console.log("🧠 System Loaded Successfully\n");

    // TEST MODE (you can replace with CLI or chatbot later)
    const testInputs = [
        "मेरा नाम अमित है",
        "उसका नाम क्या है",
        "2+2",
        "resume search करो",
        "hello AI"
    ];

    for (const input of testInputs) {

        console.log("\n======================");
        console.log("USER:", input);

        const response = await controller.handle(input);

        console.log("AI RESPONSE:");
        console.log(JSON.stringify(response, null, 2));
    }

    console.log("\n✅ AI Run Complete");
}

startAI();
