require("dotenv").config();
const axios = require("axios");

async function run() {
  try {
    const response = await axios.post(
      "https://api.anthropic.com/v1/messages",
      {
        model: process.env.MODEL,
        max_tokens: 100,
        messages: [
          { role: "user", content: "Hello, who are you?" }
        ]
      },
      {
        headers: {
          "x-api-key": process.env.ANTHROPIC_API_KEY,
          "anthropic-version": "2023-06-01",
          "content-type": "application/json"
        }
      }
    );

    console.log(response.data.content[0].text);
  } catch (error) {
    console.error(error.response?.data || error.message);
  }
}

run();