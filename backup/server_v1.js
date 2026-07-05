const express = require("express");
const cors = require("cors");
const router = require("../router");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/chat", async (req, res) => {
    try {
        const message = req.body.message || "";

        console.log("📩 USER:", message);

        const result = await router.ask(message);

        console.log("🤖 AI:", result);

        res.json(result);

    } catch (err) {

        console.error(err);

        res.status(500).json({
            error: err.message
        });

    }
});

app.get("/", (req, res) => {
    res.send("🚀 Amit AI API Running");
});

const PORT = 5000;

app.listen(PORT, "0.0.0.0", () => {
    console.log("");
    console.log("================================");
    console.log("🚀 Amit AI API Started");
    console.log("🌐 http://0.0.0.0:" + PORT);
    console.log("================================");
    console.log("");
});
