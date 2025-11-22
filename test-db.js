const fs = require("fs");

// Read .env file
const envFile = fs.readFileSync(".env", "utf8");
console.log("=== .env file content ===");
console.log(envFile);
console.log("=========================");

// Parse DATABASE_URL
const match = envFile.match(/DATABASE_URL="(.*)"/);
if (match) {
  console.log("\nParsed DATABASE_URL:", match[1]);
  console.log("Starts with mysql://?", match[1].startsWith("mysql://"));
} else {
  console.log("\n❌ Could not find DATABASE_URL in .env file");
}
