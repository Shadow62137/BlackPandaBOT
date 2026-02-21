const { REST, Routes, SlashCommandBuilder } = require('discord.js');

const commands = [
    new SlashCommandBuilder()
        .setName('setup')
        .setDescription('Créer la structure du serveur')
].map(command => command.toJSON());

const rest = new REST({ version: '10' }).setToken(process.env.TOKEN);

(async () => {
    try {
        await rest.put(
            Routes.applicationCommands('1473772774613979227'),
            { body: commands },
        );
        console.log('Commande /setup créée !');
    } catch (error) {
        console.error(error);
    }
})();