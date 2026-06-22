const { SlashCommandBuilder, REST, Routes } = require('discord.js');
const config = require('../config');

const commands = [
    new SlashCommandBuilder()
        .setName('apply')
        .setDescription('Submit an application to join Dorn Company')
        .toJSON()
];

module.exports = async function registerCommands(client) {
    const rest = new REST({ version: '10' }).setToken(process.env.TOKEN);

    try {
        await rest.put(
            Routes.applicationGuildCommands(client.user.id, config.guildId),
            { body: commands }
        );

        // Clears old global commands so /apply does not appear twice.
        await rest.put(
            Routes.applicationCommands(client.user.id),
            { body: [] }
        );

        console.log('Global slash commands cleared.');
        console.log('Slash commands registered.');
    } catch (error) {
        console.error('Error registering slash commands:', error);
    }
};
