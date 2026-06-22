const config = require('../config');

module.exports = function startOnlineCheck(client) {
    setInterval(async () => {
        const now = new Date();

        if (
            now.getMinutes() === 0 &&
            [0, 4, 8, 12, 16, 20].includes(now.getHours())
        ) {
            const channel = client.channels.cache.find(
                ch => ch.name === config.channels.botCommands
            );

            if (!channel) return;

            await channel.send('D-9AC Online Check');
        }
    }, 60000);
};
