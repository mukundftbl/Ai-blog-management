import { OpenRouter } from "@openrouter/sdk";

const openrouter = new OpenRouter({
  apiKey: process.env.OPENROUTER_API_KEY,
});

async function main(prompt) {
  try {
    const completion = await openrouter.chat.send({
      chatRequest: {
        model: "google/gemma-4-26b-a4b-it:free", // You can change this later
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      },
    });

    return completion.choices[0].message.content;

  } catch (error) {
    console.log(error);
    throw new Error(error.message);
  }
}

export default main;