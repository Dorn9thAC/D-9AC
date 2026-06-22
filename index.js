require('dotenv').config();

const { Client, GatewayIntentBits } = require('discord.js');

const registerCommands = require('./commands/registerCommands');
const handleApplications = require('./systems/applications');
const handleMessageCreate = require('./events/messageCreate');
const handleGuildMemberAdd = require('./events/guildMemberAdd');
const handleGuildMemberRemove = require('./events/guildMemberRemove');
const startOnlineCheck = require('./timers/onlineCheck');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers
    ]
});

client.once('clientReady', async () => {
    console.log(`D-9AC online as ${client.user.tag}`);

    await registerCommands(client);
    startOnlineCheck(client);
});

client.on('interactionCreate', handleApplications);
client.on('messageCreate', handleMessageCreate);
client.on('guildMemberAdd', handleGuildMemberAdd);
client.on('guildMemberRemove', handleGuildMemberRemove);

client.login(process.env.TOKEN);
