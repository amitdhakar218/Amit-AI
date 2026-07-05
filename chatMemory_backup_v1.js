let messages = [];

function addMessage(role, text) {
  messages.push({
    role,
    text,
    time: new Date().toISOString()
  });

  // Keep only last 20 messages
  if (messages.length > 20) {
    messages.shift();
  }
}

function getMessages() {
  return messages;
}

function getLastUserMessage() {
  for (let i = messages.length - 1; i >= 0; i--) {
    if (messages[i].role === "user") {
      return messages[i].text;
    }
  }
  return null;
}

// NEW: Get previous user message (ignores the current one)
function getPreviousUserMessage() {
  let count = 0;

  for (let i = messages.length - 1; i >= 0; i--) {
    if (messages[i].role === "user") {
      count++;

      if (count === 2) {
        return messages[i].text;
      }
    }
  }

  return null;
}

function findMessage(keyword) {
  keyword = keyword.toLowerCase();

  return messages.find(m =>
    m.text.toLowerCase().includes(keyword)
  );
}

function clearMemory() {
  messages = [];
}

module.exports = {
  addMessage,
  getMessages,
  getLastUserMessage,
  getPreviousUserMessage,
  findMessage,
  clearMemory
};
