const memory = require("../memory");

function learn(text) {

  const original = text;
  const lower = text.toLowerCase();

  // ---------- English ----------

  if (lower.startsWith("my name is ")) {
    const name = original.substring(11).trim();
    memory.remember("name", name);
    return "✅ I learned your name.";
  }

  if (lower.startsWith("my city is ")) {
    const city = original.substring(11).trim();
    memory.remember("city", city);
    return "✅ I learned your city.";
  }

  // ---------- Hindi ----------

  if (original.startsWith("मेरा नाम ")) {
    const name = original.replace("मेरा नाम ", "").replace(" है", "").trim();
    memory.remember("name", name);
    return "✅ मैंने आपका नाम याद कर लिया।";
  }

  if (original.startsWith("मैं ") && original.includes(" में रहता")) {
    const city = original.split(" ")[1];
    memory.remember("city", city);
    return "✅ मैंने आपका शहर याद कर लिया।";
  }

  return "🤔 Nothing to learn.";
}

module.exports = {
  learn
};
