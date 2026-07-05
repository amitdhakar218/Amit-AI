const knowledgeBase = {
    "who are you": "I am Amit AI — your personal assistant built on Node.js.",
    "तुम कौन हो": "मैं Amit AI हूँ, तुम्हारा personal assistant।",
    
    "what is ai": "AI means Artificial Intelligence — a system that can think and learn like humans.",
    "ai क्या है": "AI एक ऐसी technology है जो इंसानों की तरह सोच और सीख सकती है।",

    "what is nodejs": "Node.js is a JavaScript runtime used to build backend applications.",
    "nodejs क्या है": "Node.js एक server-side JavaScript environment है।",

    "your name": "My name is Amit AI.",
    "तुम्हारा नाम": "मेरा नाम Amit AI है।"
};

function getKnowledgeResponse(text) {
    const t = text.toLowerCase().trim();

    if (knowledgeBase[t]) {
        return knowledgeBase[t];
    }

    return null;
}

module.exports = { getKnowledgeResponse };
