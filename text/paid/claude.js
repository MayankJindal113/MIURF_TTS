require('dotenv').config();
const express = require('express');
const { default: Anthropic } = require('@anthropic-ai/sdk');

const app = express();
const PORT = process.env.PORT;

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

app.get('/', async (req, res) => {
  try {
    const message = await client.messages.create({
      model: 'claude-3-5-sonnet-latest',
      max_tokens: 1024,
      messages: [{ role: 'user', content: 'Hello, Claude Tell me an interesting fact !' }],
    });

    res.send(message.content);
  } catch (error) {
    console.error("Claude API Error:", error.response?.data || error.message);
    res.status(500).send("Failed to fetch Claude response.");
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
