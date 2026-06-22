const config = require('../config');

module.exports = async function handleGuildMemberRemove(member) {
    const channel = member.guild.channels.cache.find(
        ch => ch.name === config.channels.exitGate
    );

    if (!channel) return;

    await channel.send(`Transmission Lost. ${member.displayName} has departed from the server.`);
};
