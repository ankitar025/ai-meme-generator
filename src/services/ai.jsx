import OpenAI from "openai";

const apiKey = import.meta.env.VITE_OPENAI_API_KEY;

if (!apiKey) {
  console.error(
    "Missing VITE_OPENAI_API_KEY. Add it to a .env file in the project root."
  );
}

const openai = new OpenAI({
  apiKey: apiKey ?? "",
  dangerouslyAllowBrowser: true,
});

export async function generateMeme(prompt) {
  if (!apiKey) {
    throw new Error(
      "OpenAI API key is missing. Create a .env file with VITE_OPENAI_API_KEY=your_key"
    );
  }

  const response = await openai.chat.completions.create({
    model: "gpt-5-nano",
    messages: [{ role: "user", content: prompt }],
  });

  return response.choices[0]?.message?.content ?? "";
}
