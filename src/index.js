require("dotenv").config();
const bedrock = require("bedrock-protocol");
const readline = require("node:readline");

const host = process.env.MC_HOST || "ViableJarl7233.aternos.me";
const port = Number(process.env.MC_PORT || 19132);
const username = process.env.BOT_USERNAME || "Ruby";

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("MC_PORT must be a valid port number.");
}

console.log(`Ruby is connecting to ${host}:${port}...`);
console.log("تنبيه: يجب أن يكون السيرفر شغالًا وأن تسمح إعداداته بدخول البوت.");

const client = bedrock.createClient({
  host,
  port,
  username,
  offline: process.env.OFFLINE_MODE !== "false",
  connectTimeout: 15000
});

client.on("join", () => {
  console.log("تم اتصال Ruby بالسيرفر!");
  console.log("اكتب رسالة ثم اضغط Enter لإرسالها داخل اللعبة.");
});

client.on("text", (packet) => {
  const message = packet.message || packet.parameters?.join(" ") || "";
  if (message) console.log("[الدردشة]", message);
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
    client.queue("text", {
      type: "chat",
      needs_translation: false,
      source_name: username,
      message,
      xuid: "",
      platform_chat_id: ""
    });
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
