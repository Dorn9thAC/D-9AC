const {
    ModalBuilder,
    TextInputBuilder,
    TextInputStyle,
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle
} = require('discord.js');

const config = require('../config');

module.exports = async function handleApplications(interaction) {
    if (interaction.isChatInputCommand() && interaction.commandName === 'apply') {
        return showApplicationPart1(interaction);
    }

    if (interaction.isModalSubmit() && interaction.customId === 'application_part_1') {
        return handleApplicationPart1(interaction);
    }

    if (interaction.isButton() && interaction.customId.startsWith('application_part_2:')) {
        return showApplicationPart2(interaction);
    }

    if (interaction.isModalSubmit() && interaction.customId.startsWith('application_part_2:')) {
        return handleApplicationPart2(interaction);
    }

    if (interaction.isButton() && interaction.customId.startsWith('application_part_3:')) {
        return showApplicationPart3(interaction);
    }

    if (interaction.isModalSubmit() && interaction.customId.startsWith('application_part_3:')) {
        return handleApplicationFinal(interaction);
    }

    if (interaction.isButton() && interaction.customId.startsWith('application_accept:')) {
        return handleApplicationAccept(interaction);
    }

    if (interaction.isButton() && interaction.customId.startsWith('application_reject:')) {
        return handleApplicationReject(interaction);
    }
};

async function showApplicationPart1(interaction) {
    const modal = new ModalBuilder()
        .setCustomId('application_part_1')
        .setTitle('Dorn Company Application - Part 1');

    const discordName = new TextInputBuilder()
        .setCustomId('discord_name')
        .setLabel('Discord Name')
        .setStyle(TextInputStyle.Short)
        .setRequired(true);

    const cloneNumbers = new TextInputBuilder()
        .setCustomId('clone_numbers')
        .setLabel('Clone Numbers')
        .setPlaceholder('Example: 0203')
        .setStyle(TextInputStyle.Short)
        .setRequired(true);

    const nickname = new TextInputBuilder()
        .setCustomId('nickname')
        .setLabel('Nickname')
        .setStyle(TextInputStyle.Short)
        .setRequired(true);

    const readRules = new TextInputBuilder()
        .setCustomId('read_rules')
        .setLabel('Have you read the rules? Y/N')
        .setStyle(TextInputStyle.Short)
        .setRequired(true);

    const priorMember = new TextInputBuilder()
        .setCustomId('prior_member')
        .setLabel('Are you a prior member? Y/N')
        .setStyle(TextInputStyle.Short)
        .setRequired(true);

    modal.addComponents(
        new ActionRowBuilder().addComponents(discordName),
        new ActionRowBuilder().addComponents(cloneNumbers),
        new ActionRowBuilder().addComponents(nickname),
        new ActionRowBuilder().addComponents(readRules),
        new ActionRowBuilder().addComponents(priorMember)
    );

    await interaction.showModal(modal);
}

async function handleApplicationPart1(interaction) {
    const discordName = interaction.fields.getTextInputValue('discord_name');
    const cloneNumbers = interaction.fields.getTextInputValue('clone_numbers');
    const nickname = interaction.fields.getTextInputValue('nickname');
    const readRules = interaction.fields.getTextInputValue('read_rules');
    const priorMember = interaction.fields.getTextInputValue('prior_member');

    const continueButton = new ButtonBuilder()
        .setCustomId(`application_part_2:${discordName}:${cloneNumbers}:${nickname}:${readRules}:${priorMember}`)
        .setLabel('Continue to Part 2')
        .setStyle(ButtonStyle.Primary);

    const row = new ActionRowBuilder().addComponents(continueButton);

    await interaction.reply({
        content: 'Part 1 received. Continue to Part 2.',
        components: [row],
        ephemeral: true
    });
}

async function showApplicationPart2(interaction) {
    const modal = new ModalBuilder()
        .setCustomId(interaction.customId)
        .setTitle('Dorn Company Application - Part 2');

    const training = new TextInputBuilder()
        .setCustomId('training')
        .setLabel('Can you attend trainings? Y/N')
        .setStyle(TextInputStyle.Short)
        .setRequired(true);

    const mainOps = new TextInputBuilder()
        .setCustomId('main_ops')
        .setLabel('Can you attend main operations? Y/N')
        .setStyle(TextInputStyle.Short)
        .setRequired(true);

    const teamspeak = new TextInputBuilder()
        .setCustomId('teamspeak')
        .setLabel('Do you have TeamSpeak? Y/N')
        .setStyle(TextInputStyle.Short)
        .setRequired(true);

    const installMods = new TextInputBuilder()
        .setCustomId('install_mods')
        .setLabel('Do you know how to install mods? Y/N')
        .setStyle(TextInputStyle.Short)
        .setRequired(true);

    const armaHours = new TextInputBuilder()
        .setCustomId('arma_hours')
        .setLabel('How many hours have you played Arma 3?')
        .setStyle(TextInputStyle.Short)
        .setRequired(true);

    modal.addComponents(
        new ActionRowBuilder().addComponents(training),
        new ActionRowBuilder().addComponents(mainOps),
        new ActionRowBuilder().addComponents(teamspeak),
        new ActionRowBuilder().addComponents(installMods),
        new ActionRowBuilder().addComponents(armaHours)
    );

    await interaction.showModal(modal);
}

async function handleApplicationPart2(interaction) {
    const savedData = interaction.customId.split(':');

    const discordName = savedData[1];
    const cloneNumbers = savedData[2];
    const nickname = savedData[3];
    const readRules = savedData[4];
    const priorMember = savedData[5];

    const training = interaction.fields.getTextInputValue('training');
    const mainOps = interaction.fields.getTextInputValue('main_ops');
    const teamspeak = interaction.fields.getTextInputValue('teamspeak');
    const installMods = interaction.fields.getTextInputValue('install_mods');
    const armaHours = interaction.fields.getTextInputValue('arma_hours');

    const continueButton = new ButtonBuilder()
        .setCustomId(
            `application_part_3:${discordName}:${cloneNumbers}:${nickname}:${readRules}:${priorMember}:${training}:${mainOps}:${teamspeak}:${installMods}:${armaHours}`
        )
        .setLabel('Continue to Part 3')
        .setStyle(ButtonStyle.Primary);

    const row = new ActionRowBuilder().addComponents(continueButton);

    await interaction.reply({
        content: 'Part 2 received. Continue to Part 3.',
        components: [row],
        ephemeral: true
    });
}

async function showApplicationPart3(interaction) {
    const modal = new ModalBuilder()
        .setCustomId(interaction.customId)
        .setTitle('Dorn Company Application - Part 3');

    const priorUnits = new TextInputBuilder()
        .setCustomId('prior_units')
        .setLabel('Prior Units')
        .setStyle(TextInputStyle.Paragraph)
        .setRequired(true);

    const interestedRoles = new TextInputBuilder()
        .setCustomId('interested_roles')
        .setLabel('What roles are you interested in?')
        .setStyle(TextInputStyle.Paragraph)
        .setRequired(true);

    const foundUs = new TextInputBuilder()
        .setCustomId('found_us')
        .setLabel('How did you find us?')
        .setStyle(TextInputStyle.Short)
        .setRequired(true);

    const recruiterAvailability = new TextInputBuilder()
        .setCustomId('recruiter_availability')
        .setLabel('When can you talk with a recruiter?')
        .setStyle(TextInputStyle.Paragraph)
        .setRequired(true);

    modal.addComponents(
        new ActionRowBuilder().addComponents(priorUnits),
        new ActionRowBuilder().addComponents(interestedRoles),
        new ActionRowBuilder().addComponents(foundUs),
        new ActionRowBuilder().addComponents(recruiterAvailability)
    );

    await interaction.showModal(modal);
}

async function handleApplicationFinal(interaction) {
    const savedData = interaction.customId.split(':');

    const discordName = savedData[1];
    const cloneNumbers = savedData[2];
    const nickname = savedData[3];
    const readRules = savedData[4];
    const priorMember = savedData[5];
    const training = savedData[6];
    const mainOps = savedData[7];
    const teamspeak = savedData[8];
    const installMods = savedData[9];
    const armaHours = savedData[10];

    const priorUnits = interaction.fields.getTextInputValue('prior_units');
    const interestedRoles = interaction.fields.getTextInputValue('interested_roles');
    const foundUs = interaction.fields.getTextInputValue('found_us');
    const recruiterAvailability = interaction.fields.getTextInputValue('recruiter_availability');

    const recruitersOffice = interaction.guild.channels.cache.find(
        ch => ch.name === config.channels.recruitersOffice
    );

    const applicationsChannel = interaction.guild.channels.cache.find(
        ch => ch.name === config.channels.applications
    );

    if (!recruitersOffice || !applicationsChannel) {
        await interaction.reply({
            content: 'Application channels could not be found.',
            ephemeral: true
        });
        return;
    }

    const acceptButton = new ButtonBuilder()
        .setCustomId(`application_accept:${interaction.user.id}`)
        .setLabel('Accept')
        .setStyle(ButtonStyle.Success);

    const rejectButton = new ButtonBuilder()
        .setCustomId(`application_reject:${interaction.user.id}`)
        .setLabel('Reject')
        .setStyle(ButtonStyle.Danger);

    const row = new ActionRowBuilder().addComponents(acceptButton, rejectButton);

    await recruitersOffice.send({
        content:
            `<@&${config.roles.recruiter}>\n` +
            `A new application has been sent.\n\n` +
            `**Applicant:** ${interaction.user}\n\n` +
            `**Discord Name:** ${discordName}\n` +
            `**Clone Numbers:** ${cloneNumbers}\n` +
            `**Nickname:** ${nickname}\n` +
            `**Have you read the rules?:** ${readRules}\n` +
            `**Are you a prior member?:** ${priorMember}\n` +
            `**Can attend trainings?:** ${training}\n` +
            `**Can attend main operations?:** ${mainOps}\n` +
            `**TeamSpeak:** ${teamspeak}\n` +
            `**Can install mods?:** ${installMods}\n` +
            `**Arma 3 Hours:** ${armaHours}\n` +
            `**Prior Units:** ${priorUnits}\n` +
            `**Interested Roles:** ${interestedRoles}\n` +
            `**How did you find us?:** ${foundUs}\n` +
            `**Recruiter Availability:** ${recruiterAvailability}`,
        components: [row]
    });

    await applicationsChannel.send(
        '------------------------------------\n' +
        'NEW DORN COMPANY APPLICATION\n' +
        '------------------------------------\n' +
        `**Applicant:** ${interaction.user}\n` +
        `**Discord Name:** ${discordName}\n` +
        `**Clone Numbers:** ${cloneNumbers}\n` +
        `**Nickname:** ${nickname}\n` +
        `**Have you read the rules?:** ${readRules}\n` +
        `**Are you a prior member?:** ${priorMember}\n` +
        `**Can attend trainings?:** ${training}\n` +
        `**Can attend main operations?:** ${mainOps}\n` +
        `**TeamSpeak:** ${teamspeak}\n` +
        `**Can install mods?:** ${installMods}\n` +
        `**Arma 3 Hours:** ${armaHours}\n` +
        `**Prior Units:** ${priorUnits}\n` +
        `**Interested Roles:** ${interestedRoles}\n` +
        `**How did you find us?:** ${foundUs}\n` +
        `**Recruiter Availability:** ${recruiterAvailability}`
    );

    await interaction.reply({
        content: 'Your application has been submitted.',
        ephemeral: true
    });
}

async function handleApplicationAccept(interaction) {
    const userId = interaction.customId.split(':')[1];

    const applicationsChannel = interaction.guild.channels.cache.find(
        ch => ch.name === config.channels.applications
    );

    if (!applicationsChannel) {
        await interaction.reply({
            content: 'Applications channel not found.',
            ephemeral: true
        });
        return;
    }

    const member = await interaction.guild.members.fetch(userId);

    const dornCompanyRole = interaction.guild.roles.cache.get(config.roles.dornCompany);
    const recruitRole = interaction.guild.roles.cache.get(config.roles.cloneRecruit);

    if (!dornCompanyRole || !recruitRole) {
        await interaction.reply({
            content: 'One or more roles could not be found.',
            ephemeral: true
        });
        return;
    }

    await member.roles.add([dornCompanyRole, recruitRole]);

    await applicationsChannel.send(
        `<@${userId}> your application has been accepted. You have been assigned to Dorn Company as a Clone Recruit.`
    );

    await interaction.reply({
        content: 'Application accepted and roles assigned.',
        ephemeral: true
    });
}

async function handleApplicationReject(interaction) {
    const userId = interaction.customId.split(':')[1];

    const applicationsChannel = interaction.guild.channels.cache.find(
        ch => ch.name === config.channels.applications
    );

    if (!applicationsChannel) {
        await interaction.reply({
            content: 'Applications channel not found.',
            ephemeral: true
        });
        return;
    }

    await applicationsChannel.send(
        `<@${userId}> your application has been rejected. Please contact a recruiter if you have questions.`
    );

    await interaction.reply({
        content: 'Application rejected.',
        ephemeral: true
    });
}
