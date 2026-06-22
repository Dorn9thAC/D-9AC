module.exports = async function handleMessageCreate(message) {
    if (message.author.bot) return;

    const content = message.content.toLowerCase();

    if (message.content === '!htmls') {
        await message.channel.send(
            '``These are dependency mods for the Unit. They will update with each mission, so all you will need to do it unload all mods, and load 9th Main. The dependencies will follow.\n\n``' +
            '``9th Main Mod\n' +
            'https://steamcommunity.com/sharedfiles/filedetails/?id=3707200516\n\n``' +
            '``9th Training Mod\n' +
            'https://steamcommunity.com/sharedfiles/filedetails/?id=3707198018``'
        );
    }

    if (message.content === 'do it') {
        await message.reply('https://giphy.com/gifs/pTQUOfSmjo2hG');
    }

    if (content.includes('<@&1516870239844040977>')) {
        await message.reply('https://giphy.com/gifs/starwars-season-5-star-wars-l1ugjCJMlSyIqKp5S');
    }

    if (content.includes('hello there')) {
        await message.reply('https://giphy.com/gifs/7JC7bCJJGj44aBwB8p');
    }

    if (content.includes('roger roger')) {
        await message.reply('https://giphy.com/gifs/starwars-season-2-star-wars-3ohuAjwqVEu45dvAdi');
    }

    const acknowledgements = [
        'yes sir',
        'will do',
        'copy',
        'o7',
    ];

    if (acknowledgements.some(ack => content.includes(ack))) {
        await message.reply('https://giphy.com/gifs/starwars-the-bad-batch-commander-cody-V37PUCKIf73csyb58a');
    }
};
