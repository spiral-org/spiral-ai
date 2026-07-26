const { REST, Routes } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
  hooks: {
    bot_ready: async (payload, runtime) => {
      const { client } = payload;
      const config = runtime.getPluginConfig('spiral_slash_commands');

      if (config.enabled === false || config.autoRegister === false) return;

      const clientId = config.clientId || runtime.config.clientId;
      if (!clientId) {
        console.log('[slash] No clientId found - skipping slash command registration');
        return;
      }

      const slashCommands = runtime.pluginManager.getSlashCommands();
      if (slashCommands.length === 0) {
        console.log('[slash] No slash commands found in any plugin');
        return;
      }

      console.log(`[slash] Found ${slashCommands.length} slash command(s):`);
      const grouped = {};
      for (const cmd of slashCommands) {
        if (!grouped[cmd.plugin]) grouped[cmd.plugin] = [];
        grouped[cmd.plugin].push({
          name: cmd.name,
          description: cmd.description,
          options: cmd.options || []
        });
      }

      for (const [pluginName, cmds] of Object.entries(grouped)) {
        const manifest = runtime.pluginManager.plugins.get(pluginName)?.manifest;
        const names = cmds.map(c => c.name).join(', ');
        console.log(`[slash]   ${pluginName}: ${names}`);
      }

      const rest = new REST({ version: '10' }).setToken(runtime.config.token);
      const globalDefault = runtime.config.perGuildSlash || false;

      for (const [pluginName, commandsData] of Object.entries(grouped)) {
        const manifest = runtime.pluginManager.plugins.get(pluginName)?.manifest;
        const usePerGuild = manifest?.perGuildSlash ?? globalDefault;

        try {
          if (usePerGuild) {
            const guilds = [...client.guilds.cache.values()];
            for (const guild of guilds) {
              const existing = await rest.get(Routes.applicationGuildCommands(clientId, guild.id));
              const merged = [...existing.filter(e => !commandsData.some(c => c.name === e.name)), ...commandsData];
              await rest.put(Routes.applicationGuildCommands(clientId, guild.id), { body: merged });
            }
            console.log(`[slash] Registered ${commandsData.length} commands from ${pluginName} in ${guilds.length} guild(s)`);
          } else {
            const existing = await rest.get(Routes.applicationCommands(clientId));
            const merged = [...existing.filter(e => !commandsData.some(c => c.name === e.name)), ...commandsData];
            await rest.put(Routes.applicationCommands(clientId), { body: merged });
            console.log(`[slash] Registered ${commandsData.length} commands from ${pluginName} globally`);
          }
        } catch (error) {
          console.error(`[slash] Failed to register commands for ${pluginName}:`, error.message);
        }
      }
    },

    interaction_received: async (payload, runtime) => {
      const { interaction } = payload;
      if (!interaction.isChatInputCommand()) return;

      const commandName = interaction.commandName;
      const cmd = runtime.pluginManager.getCommand(commandName);

      if (!cmd || !cmd.slash) {
        await interaction.reply({ content: 'Command not found.', ephemeral: true });
        return;
      }

      try {
        await cmd.handler(interaction, interaction.options.data.map(o => o.value), runtime);
      } catch (error) {
        console.error(`Error executing slash command ${commandName}:`, error);
        const reply = { content: 'An error occurred.', ephemeral: true };
        if (interaction.replied || interaction.deferred) {
          await interaction.followUp(reply);
        } else {
          await interaction.reply(reply);
        }
      }
    }
  },

  api: {
    registerCommands: async (client, commands, runtime) => {
      const clientId = runtime.config.clientId;
      if (!clientId) return;

      const rest = new REST({ version: '10' }).setToken(runtime.config.token);
      const body = commands.map(cmd => cmd.toJSON ? cmd.toJSON() : cmd);

      if (runtime.config.perGuildSlash) {
        const guilds = [...client.guilds.cache.values()];
        for (const guild of guilds) {
          await rest.put(Routes.applicationGuildCommands(clientId, guild.id), { body });
        }
      } else {
        await rest.put(Routes.applicationCommands(clientId), { body });
      }
    },

    unregisterAll: async (client, runtime) => {
      const clientId = runtime.config.clientId;
      if (!clientId) return;

      const rest = new REST({ version: '10' }).setToken(runtime.config.token);

      if (runtime.config.perGuildSlash) {
        const guilds = [...client.guilds.cache.values()];
        for (const guild of guilds) {
          await rest.put(Routes.applicationGuildCommands(clientId, guild.id), { body: [] });
        }
      } else {
        await rest.put(Routes.applicationCommands(clientId), { body: [] });
      }
    }
  }
};
