const memory = require("../memory");
const conversation = require("../conversation");

function resolve(text) {
    const t = text.toLowerCase();

    // नाम
    if (t.includes("उसका नाम") || t.includes("what is his name") || t.includes("her name")) {

        let name = conversation.getConversation("lastName");

        if (!name || name.startsWith("❌")) {
            name = memory.recall("name");
        }

        return {
            type: "reference",
            value: name
        };
    }

    // शहर
    if (t.includes("उसका शहर") || t.includes("वह कहाँ रहता")) {

        let city = conversation.getConversation("lastCity");

        if (!city || city.startsWith("❌")) {
            city = memory.recall("city");
        }

        return {
            type: "reference",
            value: city
        };
    }

    return {
        type: "none",
        value: null
    };
}

module.exports = {
    resolve
};
