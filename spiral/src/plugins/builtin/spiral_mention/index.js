const { EmbedBuilder } = require('discord.js');

module.exports = {
  hooks: {
    message_received: async (payload, runtime) => {
      const { message } = payload;
      const config = runtime.getPluginConfig('spiral_mention');

      if (config.enabled === false) return;

      const isDM = !message.guild;
      const isMentioned = message.mentions.has(runtime.client.user);

      if (isDM && config.dmReply === false) return;
      if (!isDM && !isMentioned) return;
      if (!isDM && config.reply === false) return;

      const prefix = runtime.config.prefix || '!';

      if (config.embed) {
        const replyText = replaceVars(config.message, message.author, prefix, runtime);
        const embed = new EmbedBuilder()
          .setColor(config.embedColor || '#00FF00')
          .setDescription(replyText);
        return message.reply({ embeds: [embed] });
      }

      const replyText = replaceVars(config.message, message.author, prefix, runtime);
      await message.reply(replyText);
    }
  },

  api: {
    getMentionMessage: (runtime) => {
      const config = runtime.getPluginConfig('spiral_mention');
      return config.message || 'Use /help to see my commands!';
    }
  }
};

function replaceVars(text, author, prefix, runtime) {
  return text
    .replace(/{user}/g, `<@${author.id}>`)
    .replace(/{username}/g, author.username)
    .replace(/{prefix}/g, prefix)
    .replace(/{bot}/g, runtime.client.user.username);
}