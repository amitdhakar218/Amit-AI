const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("🧠 AI Core v1");
console.log("Type anything (exit to quit)\n");

function think(message) {

    const text = message.toLowerCase();

    if (text === "exit") {
        console.log("👋 Bye");
        process.exit(0);
    }

    if (text.includes("hello") || text.includes("hi")) {
        return "👋 Hello Amit!";
    }

    if (text.includes("pdf")) {
        return "📄 PDF Module को भेज रहा हूँ...";
    }

    if (text.includes("image")) {
        return "🖼️ Image Module को भेज रहा हूँ...";
    }

    if (text.includes("video")) {
        return "🎥 Video Module को भेज रहा हूँ...";
    }

    if (text.includes("music") || text.includes("mp3")) {
        return "🎵 Audio Module को भेज रहा हूँ...";
    }

    return "🤔 अभी मुझे यह समझना सीखना है।";
}

rl.on("line", (msg) => {
    console.log(think(msg));
});

