const { Client, GatewayIntentBits, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, Events } = require('discord.js');
require('dotenv').config();

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent]
});

client.once(Events.ClientReady, () => {
  console.log(`✅ Logged in as ${client.user.tag}`);
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;
  if (interaction.commandName === 'verify') {
    const embed = new EmbedBuilder()
      .setTitle('🔰 VERIFY TO ACCESS THE SERVER')
      .setDescription(
        'To gain access to **Heaven SAB TRADERS**, you need to prove that you are a human by completing an anti-bot challenge.\n\nIf you do not see the button below, please update your Discord app or use a browser.'
      )
      .setColor(0xFF0000)
      .setTimestamp();

    const button = new ButtonBuilder()
      .setLabel('Verify')
      .setStyle(ButtonStyle.Danger)
      .setCustomId('verify_button');

    const row = new ActionRowBuilder().addComponents(button);
    await interaction.reply({ embeds: [embed], components: [row] });
  }
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isButton()) return;

  if (interaction.customId === 'verify_button') {
    const replyEmbed = new EmbedBuilder()
      .setColor(0xFF0000)
      .setTitle('🧠 Verify Yourself to Gain Access to the Server')
      .setDescription(
        `Please complete our [**captcha**](https://discord.com/oauth2/authorize?client_id=${process.env.CLIENT_ID}&redirect_uri=https%3A%2F%2Fro-verify-gateway.netlify.app%2F&response_type=code&scope=identify) here to prove you are a human.`
      );

    await interaction.reply({ embeds: [replyEmbed], ephemeral: true });
  }
});

client.login(process.env.TOKEN);