# 🤖 WhatsApp + Claude Bot — Guía de despliegue

## Lo que necesitas antes de empezar

- Cuenta en GitHub (gratis): https://github.com
- Cuenta en Render (gratis): https://render.com
- API Key de Anthropic: https://console.anthropic.com
- El token de acceso de WhatsApp (de la pantalla de Meta que ya tienes abierta)

---

## PASO 1 — Sube el proyecto a GitHub

1. Ve a https://github.com/new
2. Crea un repositorio nuevo llamado `whatsapp-claude-bot` (privado)
3. Sube todos los archivos de esta carpeta al repositorio

---

## PASO 2 — Despliega en Render

1. Ve a https://render.com y crea una cuenta (o inicia sesión)
2. Pulsa **"New +"** → **"Web Service"**
3. Conecta tu cuenta de GitHub y selecciona el repositorio `whatsapp-claude-bot`
4. Configura así:
   - **Name**: whatsapp-claude-bot
   - **Runtime**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Pulsa **"Create Web Service"**
6. Render te dará una URL pública tipo: `https://whatsapp-claude-bot.onrender.com`

---

## PASO 3 — Añade las variables de entorno en Render

En tu servicio de Render, ve a **Environment** y añade estas variables:

| Variable | Valor |
|---|---|
| `ANTHROPIC_API_KEY` | Tu clave de Anthropic (sk-ant-...) |
| `WHATSAPP_PHONE_NUMBER_ID` | 12073812757811124 |
| `WHATSAPP_ACCESS_TOKEN` | Tu token de acceso de Meta |
| `VERIFY_TOKEN` | Una palabra secreta que tú elijas, ej: `mi_bot_secreto` |

---

## PASO 4 — Configura el webhook en Meta

1. En la pantalla de Meta for Developers, ve a **"Paso 3: Configura webhooks"**
2. Pulsa **"Configurar webhooks"**
3. Rellena:
   - **URL de callback**: `https://TU-URL-DE-RENDER.onrender.com/webhook`
   - **Token de verificación**: el mismo valor que pusiste en `VERIFY_TOKEN`
4. Suscríbete al campo **messages**
5. Pulsa **Verificar y guardar** — debería ponerse verde ✅

---

## PASO 5 — Prueba el bot

1. En Meta, en el **Paso 1**, despliega el campo **"A"** y añade tu número de teléfono real
2. Envía un WhatsApp al número de prueba (+1 555 654 8991)
3. Claude debería responderte automáticamente

---

## ⚠️ Límite del token de prueba

El token de acceso que genera Meta **caduca cada 24 horas** en modo prueba.
Para producción necesitarás generar un token permanente desde el Administrador del Sistema de tu cuenta de empresa de Meta.

---

## Estructura del proyecto

```
whatsapp-claude-bot/
├── src/
│   ├── index.js      → Servidor Express principal
│   ├── webhook.js    → Recibe y verifica mensajes de WhatsApp
│   ├── claude.js     → Llama a la API de Anthropic
│   └── whatsapp.js   → Envía respuestas por WhatsApp
├── package.json
├── .env.example      → Plantilla de variables de entorno
└── .gitignore
```
