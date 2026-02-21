require('dotenv').config();
const { Client, GatewayIntentBits, PermissionsBitField, ChannelType } = require('discord.js');

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

client.once('ready', () => {
  console.log("Bot prêt !");
});

client.on('interactionCreate', async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === 'setup') {

    const guild = interaction.guild;

    await interaction.reply("Création du serveur en cours...");

    // ROLES
    await guild.roles.create({ name: "👑 Couronne Panda", color: "#FFD700", permissions: [PermissionsBitField.Flags.Administrator] });
    await guild.roles.create({ name: "👑 Couronne Ghost", color: "#8000FF" });
    await guild.roles.create({ name: "🛡️ Modérateur", color: "#FF0000" });
    await guild.roles.create({ name: "🎥 Streamer Officiel", color: "#FF69B4" });
    await guild.roles.create({ name: "🎬 Créateur de contenu", color: "#0099FF" });
    await guild.roles.create({ name: "🎮 Gamer" });
    await guild.roles.create({ name: "📱 TikTok Fam" });
    await guild.roles.create({ name: "🔴 Live Ping" });

    // CATEGORIES
    const infos = await guild.channels.create({
      name: "👑 INFORMATIONS",
      type: ChannelType.GuildCategory
    });

    const gaming = await guild.channels.create({
      name: "🎮 GAMING",
      type: ChannelType.GuildCategory
    });

    const rp = await guild.channels.create({
      name: "🎭 ROLEPLAY",
      type: ChannelType.GuildCategory
    });

    const live = await guild.channels.create({
      name: "🔴 LIVE",
      type: ChannelType.GuildCategory
    });

    const vocal = await guild.channels.create({
      name: "🔊 VOCAUX",
      type: ChannelType.GuildCategory
    });

    // SALONS TEXTE
    await guild.channels.create({ name: "📜-reglement", type: ChannelType.GuildText, parent: infos.id });
    await guild.channels.create({ name: "📢-annonces", type: ChannelType.GuildText, parent: infos.id });
    await guild.channels.create({ name: "📱-tiktok", type: ChannelType.GuildText, parent: infos.id });
    await guild.channels.create({ name: "🔴-lives", type: ChannelType.GuildText, parent: infos.id });

    await guild.channels.create({ name: "🎮-general", type: ChannelType.GuildText, parent: gaming.id });
    await guild.channels.create({ name: "🔫-call-of-duty", type: ChannelType.GuildText, parent: gaming.id });
    await guild.channels.create({ name: "🏝️-fortnite", type: ChannelType.GuildText, parent: gaming.id });
    await guild.channels.create({ name: "🎥-gameplays", type: ChannelType.GuildText, parent: gaming.id });

    await guild.channels.create({ name: "🏙️-rp-general", type: ChannelType.GuildText, parent: rp.id });
    await guild.channels.create({ name: "📖-lore", type: ChannelType.GuildText, parent: rp.id });

    await guild.channels.create({ name: "📡-live-notifications", type: ChannelType.GuildText, parent: live.id });
    await guild.channels.create({ name: "🎬-clips", type: ChannelType.GuildText, parent: live.id });

    // VOCAUX
    await guild.channels.create({ name: "🎤 Général", type: ChannelType.GuildVoice, parent: vocal.id });
    await guild.channels.create({ name: "🎮 Gaming", type: ChannelType.GuildVoice, parent: vocal.id });
    await guild.channels.create({ name: "🔫 Call of Duty", type: ChannelType.GuildVoice, parent: vocal.id });
    await guild.channels.create({ name: "🏝️ Fortnite", type: ChannelType.GuildVoice, parent: vocal.id });
    await guild.channels.create({ name: "🎥 Live Studio", type: ChannelType.GuildVoice, parent: vocal.id });

    await interaction.editReply("Serveur créé avec succès 👑");
  }
});

client.login(process.env.TOKEN);