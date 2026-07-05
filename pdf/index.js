const fs = require("fs");
const pdfParse = require("pdf-parse");

async function readPDF(filePath) {
    try {
        const dataBuffer = fs.readFileSync(filePath);
        const data = await pdfParse(dataBuffer);

        return {
            text: data.text,
            pages: data.numpages
        };

    } catch (err) {
        return {
            error: "PDF read failed",
            details: err.message
        };
    }
}

async function askPDF(filePath, question) {
    const pdf = await readPDF(filePath);

    if (pdf.error) return pdf;

    const text = pdf.text.toLowerCase();

    if (text.includes(question.toLowerCase())) {
        return {
            answer: "Found in PDF: " + question
        };
    }

    return {
        answer: "Not found directly in PDF",
        pages: pdf.pages
    };
}

module.exports = { readPDF, askPDF };
