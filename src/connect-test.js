require("dotenv").config();
const bedrock = require("bedrock-protocol");

const host = process.env.MC_HOST || "ViableJarl7233.aternos.me";
const port = Number(process.env.MC_PORT || 19132);
const username = process.env.BOT_USERNAME || "Ruby";
const timeoutMs = 25000;

console.log(`Testing Bedrock connection to ${host}:${port} as ${username}...`);
const client = bedrock.createClient({
  host,
  port,
  username,
  offline: process.env.OFFLINE_MODE !== "false",
  connectTimeout: 15000
});

let finished = false;
const finish = (code, message) => {
  if (finished) return;
  finished = true;
  console.log(message);
  try { client.close(); } catch {}
  process.exitCode = code;
  setTimeout(() => process.exit(code), 250).unref();
};

client.on("join", () => finish(0, "SUCCESS: Ruby joined the Bedrock server."));
client.on("disconnect", (packet) => {
  console.error("Server disconnected Ruby:", packet);
  finish(1, "FAILED: The server disconnected the bot before join completed.");
});
client.on("error", (error) => {
  console.error("Connection error:", error.message);
  finish(1, "FAILED: Could not connect. Check that Aternos is online and allows the bot.");
});
client.on("close", () => {
  if (!finished) finish(1, "FAILED: Connection closed before join completed.");
});

setTimeout(() => {
  finish(1, "FAILED: Timed out. Confirm the Aternos server is online, then run the test again.");
}, timeoutMs).unref();
