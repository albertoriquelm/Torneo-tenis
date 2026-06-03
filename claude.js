import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function askClaude(userMessage) {
  const response = await client.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 1024,
    system:
      "Eres un asistente útil que responde por WhatsApp. " +
      "Sé claro, conciso y amigable. Evita usar markdown como ** o ## " +
      "porque no se ve bien en WhatsApp.",
    messages: [{ role: "user", content: userMessage }],
  });

  return response.content[0].text;
}
