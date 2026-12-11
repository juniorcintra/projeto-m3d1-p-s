import { openai } from "./clients/openai.ts";

const response = await openai.chat.completions.create({
  model: "gpt-4o-mini",
  messages: [
    {
      role: "user",
      content: "Qual a capital do Brasil?",
    },
    {
      role: "assistant",
      content: "A capital do Brasil é Brasília.",
    },
    {
      role: "user",
      content: "E da argentina?",
    },
  ],
});

console.log(response.choices[0].message.content);
