const https = require("https");

// =========================
// REAL LLM CLIENT (CLAUDE STYLE)
// =========================

async function chat(input, context = "") {

    return new Promise((resolve) => {

        const prompt = `
You are Amit AI, a smart assistant.

Context:
${context}

User:
${input}

Give a helpful, simple Hindi-English answer.
`;

        const data = JSON.stringify({
            model: "claude-3",
            max_tokens: 500,
            messages: [
                {
                    role: "user",
                    content: prompt
                }
            ]
        });

        const options = {
            hostname: "api.anthropic.com",
            path: "/v1/messages",
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "x-api-key": process.env.CLAUDE_API_KEY || "",
                "anthropic-version": "2023-06-01"
            }
        };

        const req = https.request(options, (res) => {
            let body = "";

            res.on("data", (chunk) => {
                body += chunk;
            });

            res.on("end", () => {
                try {
                    const result = JSON.parse(body);

                    resolve({
                        type: "llm",
                        response: result
                    });

                } catch (e) {
                    resolve({
                        type: "llm_error",
                        raw: body
                    });
                }
            });
        });

        req.on("error", (err) => {
            resolve({
                type: "error",
                message: err.message
            });
        });

        req.write(data);
        req.end();
    });
}

module.exports = {
    chat
};
