const { exec } = require("child_process");

// =========================
// REAL VOICE SYSTEM (TERMUX)
// =========================

// 🔊 TEXT TO SPEECH (AI बोलेगा)
function speak(text) {
    try {
        exec(`termux-tts-speak "${text}"`);
        return {
            type: "tts",
            spoken: text
        };
    } catch (e) {
        return {
            type: "error",
            message: e.message
        };
    }
}

// 🎤 SPEECH TO TEXT (AI सुनेगा)
function listen() {
    return new Promise((resolve) => {
        console.log("🎤 Listening... बोलो कुछ");

        exec("termux-speech-to-text", (err, stdout) => {
            if (err) {
                resolve({
                    type: "error",
                    message: "Speech recognition failed"
                });
            } else {
                resolve({
                    type: "stt",
                    text: stdout.toString().trim()
                });
            }
        });
    });
}

// =========================
// AUTO VOICE COMMAND MODE
// =========================

async function voiceCommandMode() {
    const input = await listen();

    if (input.type === "stt") {
        console.log("🧠 You said:", input.text);
        return input.text;
    }

    return null;
}

module.exports = {
    speak,
    listen,
    voiceCommandMode
};
