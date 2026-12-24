import crypto from "crypto";
import readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Enter your new Admin Password: ", (answer) => {
  const password = answer.trim();
  if (!password) {
    console.error("Password cannot be empty.");
    rl.close();
    process.exit(1);
  }

  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  console.log("\nCopy this line into your .env.local and Vercel Environment Variables:\n");
  console.log(`ADMIN_PASSWORD_HASH=scrypt:${salt}:${hash}\n`);
  rl.close();
});
