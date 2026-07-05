function detectIntent(text) {
    const t = text.toLowerCase();

    // -------------------------
    // GREETING
    // -------------------------
    if (
        t.includes("hello") ||
        t.includes("hi") ||
        t.includes("namaste") ||
        t.includes("हाय") ||
        t.includes("नमस्ते")
    ) {
        return "greeting";
    }

    // -------------------------
    // IDENTITY QUESTION
    // -------------------------
    if (
        t.includes("who am i") ||
        t.includes("मेरा नाम क्या") ||
        t.includes("who are you")
    ) {
        return "identity_question";
    }

    // -------------------------
    // SAVE NAME
    // -------------------------
    if (
        t.startsWith("my name is") ||
        t.includes("मेरा नाम")
    ) {
        return "remember_name";
    }

    // -------------------------
    // SAVE CITY
    // -------------------------
    if (
        t.startsWith("my city is") ||
        t.includes("मैं") && t.includes("रहता")
    ) {
        return "remember_city";
    }

    // -------------------------
    // LAST MESSAGE
    // -------------------------
    if (
        t.includes("last message") ||
        t.includes("last kya") ||
        t.includes("पिछला मैसेज")
    ) {
        return "last_message";
    }

    // -------------------------
    // HELP
    // -------------------------
    if (
        t.includes("help") ||
        t.includes("मदद")
    ) {
        return "help";
    }

    // -------------------------
    // DEFAULT
    // -------------------------
    return "unknown";
}

module.exports = { detectIntent };
