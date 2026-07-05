const { exec } = require("child_process");
const fs = require("fs");
const path = require("path");

// =========================
// VISION / OCR SYSTEM
// =========================

function extractTextFromImage(imagePath) {
    return new Promise((resolve) => {

        if (!fs.existsSync(imagePath)) {
            return resolve({
                type: "error",
                message: "Image not found"
            });
        }

        const outputFile = path.join(__dirname, "output");

        // OCR command (Tesseract)
        const cmd = `tesseract "${imagePath}" "${outputFile}" -l eng`;

        exec(cmd, (err) => {
            if (err) {
                return resolve({
                    type: "error",
                    message: err.message
                });
            }

            try {
                const text = fs.readFileSync(outputFile + ".txt", "utf8");

                resolve({
                    type: "ocr_result",
                    text: text.trim()
                });

            } catch (e) {
                resolve({
                    type: "error",
                    message: "OCR output read failed"
                });
            }
        });
    });
}

// =========================
// SMART IMAGE ANALYZER
// =========================

async function analyzeImage(imagePath) {
    const result = await extractTextFromImage(imagePath);

    if (result.type === "ocr_result") {
        return {
            success: true,
            extracted_text: result.text,
            summary: "Image successfully read by AI Vision system"
        };
    }

    return result;
}

module.exports = {
    extractTextFromImage,
    analyzeImage
};
