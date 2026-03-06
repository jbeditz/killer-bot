module.exports = {
  name: 'say',
  execute(message, args) {
    const text = args.join(" ");
    if (!text) return message.reply("Type something to say!");

    message.channel.send(text);
  }
};