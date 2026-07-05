const learning = require("../learning");
const memory = require("../memory");
const { detectIntent } = require("../intents");
const context = require("../context");
const conversation = require("../conversation");
const chatMemory = require("../chatMemory");

function reply(text) {

  // Store current user message
  chatMemory.addMessage("user", text);

  // Learning
  const learned = learning.learn(text);
  if (learned !== "🤔 Nothing to learn.") {
    return learned;
  }

  // Detect intent
  const intent = detectIntent(text);

  // Greeting
  if (intent === "greeting") {
    return "👋 Hello Amit!";
  }

  // AI identity
  if (intent === "identity") {
    return "🤖 I am Amit AI.";
  }

  // Tell user information
  if (intent === "identity_question") {

    const name = memory.recall("name");
    const city = memory.recall("city");

    const formattedName = name
      ? name.charAt(0).toUpperCase() + name.slice(1)
      : "Unknown";

    return `🤖 You are ${formattedName}, from ${city || "unknown"}`;
  }

  // NEW FEATURE
  // Last message recall
  if (intent === "last_message") {

    const last = chatMemory.getLastUserMessage();

    if (last) {
      return `🧠 Your last message was: ${last}`;
    }

    return "🤖 I don't remember any message yet.";
  }

  // Remember name
  if (intent === "remember_name") {

    const name = text
      .replace("my name is", "")
      .replace("मेरा नाम", "")
      .trim();

    memory.remember("name", name);
    context.setContext("name", name);
    conversation.updateConversation("lastName", name);

    return "✅ I learned your name.";
  }

  // Remember city
  if (intent === "remember_city") {

    const city = text
      .replace("my city is", "")
      .replace("मैं", "")
      .replace("में रहता हूँ", "")
      .replace("में रहता", "")
      .trim();

    memory.remember("city", city);
    context.setContext("city", city);
    conversation.updateConversation("lastCity", city);

    return "✅ मैंने आपका शहर याद कर लिया।";
  }

  return "🤖 I am still learning.";
}

module.exports = {
  reply
};
