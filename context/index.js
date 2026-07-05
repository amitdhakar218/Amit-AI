let lastUserData = {};

function setContext(key, value) {
  lastUserData[key] = value;
}

function getContext(key) {
  return lastUserData[key];
}

function resolvePronouns(text) {
  const t = text.toLowerCase();

  if (t.includes("मैं") || t.includes("me") || t.includes("my")) {
    return {
      subject: "user"
    };
  }

  return {};
}

module.exports = {
  setContext,
  getContext,
  resolvePronouns
};
