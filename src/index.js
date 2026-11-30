require("dotenv").config();
const bedrock = require("bedrock-protocol");
const readline = require("node:readline");
const { getReply } = require("./commands");

const host = process.env.MC_HOST || "ViableJarl7233.aternos.me";
const port = Number(process.env.MC_PORT || 19132);
const username = process.env.BOT_USERNAME || "Ruby";
const serverKey = process.env.MC_SERVER_KEY;
const signallingUrl = process.env.MC_SIGNAL_URL || `https://${host}:${port}`;

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("MC_PORT must be a valid port number.");
}

console.log(`Ruby is connecting to ${host}:${port}...`);
console.log(`NetherNet signalling URL: ${signallingUrl}`);
console.log("تنبيه: يجب أن يكون السيرفر شغالًا وأن تسمح إعداداته بدخول البوت.");
if (!serverKey) {
  console.log("لم يتم ضبط MC_SERVER_KEY بعد؛ سيعرض Ruby بصمة هوية السيرفر ويرفض الاتصال حتى تثبيتها.");
}

const client = bedrock.createClient({
  host,
  port,
  username,
  offline: process.env.OFFLINE_MODE !== "false",
  nethernet: {
    signalling: "http",
    url: signallingUrl,
    ...(serverKey ? { serverKey } : {})
  },
  connectTimeout: 20000
});

function sendChat(message) {
  if (!message) return;
  client.queue("text", {
    type: "chat",
    needs_translation: false,
    source_name: username,
    message: String(message).slice(0, 256),
    xuid: "",
    platform_chat_id: ""
  });
}

client.on("join", () => {
  console.log("تم اتصال Ruby بالسيرفر!");
  console.log("Ruby جاهز للرد على: مساعدة، مرحبا، من أنت؟");
});

client.on("text", (packet) => {
  const message = String(packet.message || packet.parameters?.join(" ") || "").trim();
  const sender = String(packet.source_name || "");

  if (message) console.log("[الدردشة]", sender ? sender + ": " : "", message);
  if (sender && sender.toLowerCase() === username.toLowerCase()) return;
  if (packet.type && packet.type !== "chat") return;

  const reply = getReply(message);
  if (reply) {
    try {
      sendChat(reply);
      console.log("[Ruby] رد على", sender || "لاعب");
    } catch (error) {
      console.error("تعذر إرسال الرد:", error.message);
    }
  }
});

client.on("disconnect", (packet) => {
  console.log("انقطع اتصال Ruby:", packet);
});
client.on("close", () => console.log("أُغلق الاتصال."));
client.on("error", (error) => console.error("خطأ اتصال:", error.message));

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
rl.on("line", (line) => {
  const message = line.trim();
  if (!message) return;
  if (message.length > 256) {
    console.log("الرسالة طويلة؛ الحد المحلي 256 حرفًا.");
    return;
  }
  try {
    sendChat(message);
  } catch (error) {
    console.error("تعذر إرسال الرسالة:", error.message);
  }
});

process.on("SIGINT", () => {
  console.log("\nإيقاف Ruby...");
  try { client.close(); } catch {}
  rl.close();
  process.exit(0);
});
