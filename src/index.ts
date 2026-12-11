import { openai } from "./clients/openai.ts";

const response = await openai.chat.completions.create({
  model: "gpt-4o-mini",
  messages: [
    {
      role: "user",
      content:
        "Me explique RAG em 3 paragrafos como se eu fosse uma pessoa leiga em IA.",
    },
  ],
  stream: true,
});

for await (const chunk of response) {
  const text = chunk.choices[0].delta?.content ?? "";
  if (text.length) {
    process.stdout.write(text);
  }
}
