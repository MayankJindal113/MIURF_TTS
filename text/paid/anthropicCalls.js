require('dotenv').config();
const { default: Anthropic } = require('@anthropic-ai/sdk');
console.log(process.env.ANTHROPIC_API_KEY);

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const queryClaude = async() =>{
    console.log("Calling the Claude API")
    const message = await client.messages.create({
  max_tokens: 1024,
  messages: [{ role: 'user', content: 'Hello, Claude! Tell me somthing interesting!' }],
  model: 'claude-3-5-sonnet-latest',
});
console.log(message.content);
return message;
}

module.exports= queryClaude;

