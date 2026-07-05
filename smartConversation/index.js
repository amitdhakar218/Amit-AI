function analyzeTone(text) {
    const t = text.toLowerCase();

    if (t.includes("खुश") || t.includes("😊") || t.includes("good")) {
        return "positive";
    }

    if (t.includes("दुख") || t.includes("problem") || t.includes("sad") || t.includes("टेंशन")) {
        return "negative";
    }

    if (t.includes("?") || t.startsWith("what") || t.startsWith("कैसे") || t.startsWith("क्यों")) {
        return "question";
    }

    return "normal";
}

function smartReply(text, reply) {
    const tone = analyzeTone(text);

    if (tone === "positive") return "🙂 अच्छा लगा सुनकर!\n\n" + reply;
    if (tone === "negative") return "🤗 चिंता मत करो, मैं साथ हूँ!\n\n" + reply;
    if (tone === "question") return "🧠 अच्छा सवाल है...\n\n" + reply;

    return reply;
}

module.exports = { smartReply, analyzeTone };
