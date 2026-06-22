const config = require('../config');

module.exports = async function handleGuildMemberAdd(member) {
    const channel = member.guild.channels.cache.find(
        ch => ch.name === config.channels.publicLounge
    );

    if (!channel) return;

    await channel.send(
        `Greetings, ${member}! Welcome to Dorn Company \n\n` +
        'If you have any questions, feel free to reach out to a recruiter. \n\n' +
        'Once you have reviewed <#1209576554041057301> and <#1209575982407749722>, proceed to <#1516905725895381094> to submit your application, and we can get you started in the unit.'
    );
};
