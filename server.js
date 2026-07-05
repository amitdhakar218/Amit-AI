const express = require("express");
const cors = require("cors");
const path = require("path");

const controller = require("./controller");

const app = express();

app.use(cors());
app.use(express.json());

// ✅ static frontend serve
app.use(express.static(path.join(__dirname, "public")));

// ✅ chat API
app.post("/chat", (req, res) => {
    try {
        const text = req.body.message || "";
        const reply = controller.route(text);

        res.json({
            success: true,
            reply: reply
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            success: false,
            reply: "Server Error"
        });
    }
});

// ✅ home page (IMPORTANT FIX)
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

const PORT = 3000;

app.listen(PORT, "0.0.0.0", () => {
    console.log("==========================");
    console.log("🚀 Amit AI Server Started");
    console.log("==========================");
    console.log("http://127.0.0.1:" + PORT);
});
