const { Telegraf } = require('telegraf');
const bot = new Telegraf(process.env.BOT_TOKEN);

bot.start((ctx) => ctx.reply('¡Bienvenido!'));
bot.help((ctx) => ctx.reply('¿En qué puedo ayudarte?'));

bot.launch();
