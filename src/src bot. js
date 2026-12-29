
const TelegramBot = require("node-telegram-bot-api");

const token = process.env.BOT_TOKEN;
if (!token) {
  console.error("Falta BOT_TOKEN en las variables de entorno de Render");
  process.exit(1);
}

const bot = new TelegramBot(token, { polling: true });

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(msg.chat.id, "Bot activo en Render.");
});

bot.on("message", (msg) => {
  if (!msg.text || msg.text.startsWith("/start")) return;
  bot.sendMessage(msg.chat.id, `Recibido: ${msg.text}`);
});

console.log("Bot iniciado...");
