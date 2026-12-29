/**
 * Connects the contact form to the company mailbox.
 * Run: npm run setup-email
 *
 * Asks for the mailbox password, checks it with the mail server, saves it in
 * .env.local on this computer only, and sends one test email to the same mailbox.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import nextEnv from "@next/env";
import nodemailer from "nodemailer";

const FILE = ".env.local";
const quiet = { info() {}, error() {} };
const { combinedEnv: env } = nextEnv.loadEnvConfig(process.cwd(), true, quiet, true);
const user = env.SMTP_USER || "info@devsoftic.com";
const host = env.SMTP_HOST || "mail.devsoftic.com";
const port = Number(env.SMTP_PORT) || 465;

/** Reads a line without showing it on screen. */
function askHidden(question) {
  process.stdout.write(question);
  const { stdin } = process;
  return new Promise((resolve) => {
    let value = "";
    const finish = () => {
      if (stdin.isTTY) stdin.setRawMode(false);
      stdin.pause();
      stdin.removeListener("data", onData);
      process.stdout.write("\n");
      resolve(value);
    };
    const onData = (chunk) => {
      for (const ch of chunk) {
        if (ch === "\r" || ch === "\n") return finish();
        if (ch === "\u0003") {
          process.stdout.write("\nCancelled. Nothing was changed.\n");
          process.exit(1);
        }
        if (ch === "\b" || ch === "\u007f") {
          if (value) process.stdout.write("\b \b");
          value = value.slice(0, -1);
        } else if (ch >= " ") {
          value += ch;
          if (stdin.isTTY) process.stdout.write("*");
        }
      }
    };
    stdin.setEncoding("utf8");
    if (stdin.isTTY) stdin.setRawMode(true);
    stdin.on("data", onData);
    stdin.on("end", finish);
    stdin.resume();
  });
}

function stop(message) {
  console.log(`\nNOT WORKING YET: ${message}`);
  process.exit(1);
}

console.log(`Mailbox: ${user}\nServer:  ${host}:${port}\n`);
const password = await askHidden("Type the mailbox password and press Enter: ");
if (!password) stop("no password was typed.");

const transport = nodemailer.createTransport({
  host,
  port,
  secure: port === 465,
  requireTLS: port !== 465,
  auth: { user, pass: password },
  connectionTimeout: 10_000,
  greetingTimeout: 10_000,
  socketTimeout: 15_000,
});

console.log("Checking the password with your mail server...");
try {
  await transport.verify();
} catch (error) {
  if (error.code === "EAUTH") stop(`the server refused this password for ${user}. Check or reset it in your hosting panel, then run this again.`);
  stop(`could not reach the mail server (${error.message}).`);
}

// "$" has a special meaning in .env files, so it is escaped; then check it reads back unchanged.
const before = existsSync(FILE) ? readFileSync(FILE, "utf8") : "";
const quote = ["'", '"', "`"].find((q) => !password.includes(q)) ?? "";
const line = `SMTP_PASSWORD=${quote}${password.replaceAll("$", "\\$")}${quote}`;
const after = /^SMTP_PASSWORD=.*$/m.test(before)
  ? before.replace(/^SMTP_PASSWORD=.*$/m, () => line)
  : `${before}${before && !before.endsWith("\n") ? "\n" : ""}${line}\n`;
writeFileSync(FILE, after);
delete process.env.SMTP_PASSWORD;
if (nextEnv.loadEnvConfig(process.cwd(), true, quiet, true).combinedEnv.SMTP_PASSWORD !== password) {
  writeFileSync(FILE, before);
  stop("the password has characters that cannot be saved safely. Please choose one with letters, numbers and - _ ! only.");
}
console.log("Password accepted and saved on this computer.");

try {
  await transport.sendMail({
    from: { name: "Devsoftic", address: user },
    to: env.CONTACT_TO_EMAIL || user,
    subject: "Test: your website contact form is connected",
    text: "This is a test from your website. The contact form can now send messages to this mailbox.",
  });
} catch (error) {
  stop(`the password is right, but the test email was refused (${error.message}).`);
}
console.log(`\nWORKING: a test email was sent to ${env.CONTACT_TO_EMAIL || user}. Check the inbox and the spam folder.`);
console.log("Restart the website so it uses the new password.");
process.exit(0);
