import { askClaude } from "./claude.js";
import { sendWhatsAppMessage } from "./whatsapp.js";

// Meta llama a esto para verificar que el webhook es tuyo
export function verifyWebhook(req, res) {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode === "subscribe" && token === process.env.VERIFY_TOKEN) {
    console.log("Webhook verificado ✅");
    res.status(200).send(challenge);
  } else {
    console.error("Token de verificación incorrecto");
    res.sendStatus(403);
  }
}

// Procesa los mensajes entrantes
export async function handleWebhook(req, res) {
  const body = req.body;

  if (body.object !== "whatsapp_business_account") {
    return res.sendStatus(404);
  }

  try {
    const entry = body.entry?.[0];
    const change = entry?.changes?.[0];
    const message = change?.value?.messages?.[0];

    if (!message || message.type !== "text") {
      return res.sendStatus(200); // Ignorar mensajes que no son texto
    }

    const from = message.from;         // Número del usuario
    const text = message.text.body;    // Texto del mensaje

    console.log(`Mensaje de ${from}: ${text}`);

    // Preguntar a Claude
    const respuesta = await askClaude(text);

    // Enviar respuesta por WhatsApp
    await sendWhatsAppMessage(from, respuesta);

    res.sendStatus(200);
  } catch (error) {
    console.error("Error procesando mensaje:", error);
    res.sendStatus(500);
  }
}
