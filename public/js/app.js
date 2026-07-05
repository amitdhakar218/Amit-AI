// ====================================
// Amit AI Professional
// app.js
// ====================================

console.log("✅ Amit AI Professional Loaded");

// Current Chat
let currentChat = "default";

// Initialize App
window.onload = function () {

    console.log("🚀 Starting Amit AI");

    loadChat();

};

// --------------------------
// Load Chat
// --------------------------

function loadChat() {

    const chatBox = document.getElementById("chat-box");

    if (!chatBox) return;

    const data = localStorage.getItem(currentChat);

    if (data) {

        chatBox.innerHTML = data;

    } else {

        chatBox.innerHTML = "";

    }

}

// --------------------------
// Save Chat
// --------------------------

function saveChat() {

    const chatBox = document.getElementById("chat-box");

    if (!chatBox) return;

    localStorage.setItem(currentChat, chatBox.innerHTML);

}
