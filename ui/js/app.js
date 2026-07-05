async function sendMessage() {

    const input = document.getElementById("message");
    const chat = document.getElementById("chat");

    const message = input.value.trim();

    if (!message) return;

    // User Message
    chat.innerHTML += `
        <div class="message user">
            ${message}
        </div>
    `;

    input.value = "";

    chat.scrollTop = chat.scrollHeight;

    try {

        const response = await fetch("http://127.0.0.1:5000/chat", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message: message
            })

        });

        const data = await response.json();

        let reply = "";

        if (data.reply) {

            reply = data.reply;

        } else if (data.result) {

            reply = JSON.stringify(data.result, null, 2);

        } else {

            reply = JSON.stringify(data, null, 2);

        }

        chat.innerHTML += `
            <div class="message ai">
                ${reply}
            </div>
        `;

        chat.scrollTop = chat.scrollHeight;

    } catch (err) {

        chat.innerHTML += `
            <div class="message ai">
                ❌ ${err.message}
            </div>
        `;

    }

}
