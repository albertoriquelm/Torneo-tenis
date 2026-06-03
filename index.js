import express from "express";
import { handleWebhook, verifyWebhook } from "./webhook.js";

const app = express();
app.use(express.json());

// Verificación del webhook (Meta lo llama una vez al configurar)
app.get("/webhook", verifyWebhook);

// Recepción de mensajes de WhatsApp
app.post("/webhook", handleWebhook);

app.get("/", (req, res) => res.send("WhatsApp + Claude bot activo ✅"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor escuchando en puerto ${PORT}`));
