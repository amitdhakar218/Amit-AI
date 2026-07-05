const axios = require("axios");

// =========================
// INTERNET SEARCH ENGINE
// =========================

// Simple search using DuckDuckGo API (no key needed)
async function searchWeb(query) {
    try {
        const url = `https://api.duckduckgo.com/?q=${encodeURIComponent(query)}&format=json&no_html=1`;

        const res = await axios.get(url);

        const data = res.data;

        let results = [];

        // Abstract (direct answer)
        if (data.AbstractText) {
            results.push({
                type: "answer",
                text: data.AbstractText
            });
        }

        // Related topics
        if (data.RelatedTopics) {
            data.RelatedTopics.slice(0, 5).forEach(item => {
                if (item.Text) {
                    results.push({
                        type: "result",
                        text: item.Text
                    });
                }
            });
        }

        if (results.length === 0) {
            return {
                success: false,
                message: "No results found"
            };
        }

        return {
            success: true,
            query,
            results
        };

    } catch (err) {
        return {
            success: false,
            error: err.message
        };
    }
}

module.exports = {
    searchWeb
};
