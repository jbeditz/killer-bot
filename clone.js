module.exports = {
  name: 'clone',
  async execute(message) {
    try {
      const channel = message.channel;

      const cloned = await channel.clone({
        name: `${channel.name}-copy`
      });

      message.reply(`✅ Channel cloned: ${cloned}`);
    } catch (err) {
      console.error(err);
      message.reply("❌ Failed to clone channel.");
    }
  }
};