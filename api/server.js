const express = require("express");
const cors = require("cors");

const router = require("../router");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Amit AI API v2 Running"
    });
});

app.post("/chat", async (req, res) => {

    try {

        const message = String(req.body.message || "");

        console.log("📩 USER:", message);

        const response = await router.handle(message);

        console.log("🤖 RESPONSE:", response);

        res.json(response);

    } catch (err) {

        console.error("API ERROR:", err);

        res.status(500).json({
            success: false,
            error: err.message
        });

    }

});

const PORT = 5000;

app.listen(PORT, "0.0.0.0", () => {

    console.log("");
    console.log("===============================");
    console.log("🚀 Amit AI API V2 Started");
    console.log("🌐 http://0.0.0.0:5000");
    console.log("===============================");
    console.log("");

});
