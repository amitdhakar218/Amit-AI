const fs = require("fs");
const path = require("path");
const sizeOf = require("image-size");
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log("🖼️ Image AI v2");

rl.question("Image Path: ", (imagePath) => {

  if (!fs.existsSync(imagePath)) {
    console.log("❌ File नहीं मिली");
    rl.close();
    return;
  }

  try {
    const buffer = fs.readFileSync(imagePath);
    const info = sizeOf.imageSize(buffer);

    console.log("\n✅ Image मिली");
    console.log("📄 Name :", path.basename(imagePath));
    console.log("📂 Folder :", path.dirname(imagePath));
    console.log("📏 Width :", info.width);
    console.log("📐 Height :", info.height);
    console.log("🖼️ Format :", info.type);

  } catch (err) {
    console.log("❌ Error:", err.message);
  }

  rl.close();
});
