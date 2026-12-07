javascript
const http = require('http');
const { Client, GatewayIntentBits } = require('discord.js');

http.createServer((req, res) => {
  res.write('Bot online!');
  res.end();
}).listen(process.env.PORT || 3000);

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

client.once('ready', () => {
  console.log(`Bot online como ${client.user.tag}!`);
});

client.login(process.env.TOKEN);
