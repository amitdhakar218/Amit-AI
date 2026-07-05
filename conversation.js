let conversation = {
  lastName: null,
  lastCity: null
};

function updateConversation(key, value) {
  conversation[key] = value;
}

function getConversation(key) {
  return conversation[key];
}

function understandReference(text) {
  const t = text.toLowerCase();

  if (t.includes("मैं") || t.includes("me")) {
    return conversation.lastName;
  }

  return null;
}

module.exports = {
  updateConversation,
  getConversation,
  understandReference
};
