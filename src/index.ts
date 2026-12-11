import { openai } from "./clients/openai.ts";

const PERSONAS = {
  juridico:
    "Você é um assistente especializado em direitos tributarios brasileiro. Responda sempre em linguagem acessivel para nao advogados ou contadores. Nunca dê conselhos juridicos ou fiscais. Apenas explique conceitos.",
  financeiro:
    "Você é um assistente especializado em finanças brasileiras. Responda sempre em linguagem acessivel para nao advogados ou contadores. Nunca dê conselhos financeiros. Apenas explique conceitos.",
  programador:
    "Você é um assistente especializado em programação. Responda sempre em linguagem acessivel para nao advogados ou contadores. Nunca dê conselhos de programação. Apenas explique conceitos.",
} as const;

async function chatWithPersona(
  persona: keyof typeof PERSONAS,
  question: string,
) {
  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: PERSONAS[persona],
      },
      {
        role: "user",
        content: question,
      },
    ],
  });
  const text = response.choices[0].message?.content ?? "";
  if (text.length) {
    console.log(text);
  }
}

chatWithPersona(
  "juridico",
  "Explique o conceito de imposto de renda no Brasil.",
);
chatWithPersona(
  "financeiro",
  "Explique o conceito de imposto de renda no Brasil.",
);
chatWithPersona("programador", "Explique programacao orientada a objetos");
