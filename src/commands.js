const COMMANDS = {
  help: "أوامر Ruby: مساعدة، مرحبا، من أنت؟",
  hello: "أهلًا بك! أنا Ruby، مساعد سيرفر Ruby Realm.",
  identity: "أنا Ruby، بوت مساعد في سيرفر Ruby Realm. ما زلت قيد التطوير."
};

function getReply(message) {
  const text = String(message || "").trim().toLowerCase();

  if (["مساعدة", "!help", "help"].includes(text)) return COMMANDS.help;
  if (["مرحبا", "مرحباً", "هلا", "السلام عليكم"].includes(text)) return COMMANDS.hello;
  if (["من أنت", "من انت", "من أنت؟", "من انت؟"].includes(text)) return COMMANDS.identity;

  return null;
}

module.exports = { getReply };
