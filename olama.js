import { OpenRouter } from '@openrouter/sdk';
import dotenv from 'dotenv';

dotenv.config();

const openRouter = new OpenRouter({
  apiKey: process.env.OPENROUTER_API_KEY,
});

const completion = await openRouter.chat.send({
  chatGenerationParams: {
    model: 'anthropic/claude-3-haiku',
    max_tokens: 500,
    messages: [
      {
        role: 'system',
        content: `
You are FreshPod India's official AI assistant.
FreshPod is an IoT-enabled smart vending machine company in India.
Answer professionally and company-focused.
        `,
      },
      {
        role: 'user',
        content: 'How does FreshPod subscription work?',
      },
    ],
    stream: false,
  }
});

console.log(completion.choices[0].message.content);