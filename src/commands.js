// مكان الأوامر العربية القادمة. لا توجد أوامر لعب مفعلة في النسخة الأولية.
const COMMANDS = {
  help: "أهلًا! أنا Ruby، مساعد سيرفر Ruby Realm. ميزاتي ما زالت قيد التطوير."
};

function getReply(message) {
  const text = String(message || "").trim().toLowerCase();
  if (text === "مساعدة" || text === "!help" || text === "help") return COMMANDS.help;
  return null;
}

module.exports = { getReply };
