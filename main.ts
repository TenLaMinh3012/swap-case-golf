const fs = require("node:fs");
const name = fs.readdirSync("/input")[0];
const data = fs.readFileSync("/input/" + name);
for (let i = 0; i < data.length; i++) {
  const byte = data[i];
  if (byte >= 65 && byte <= 90) data[i] = byte + 32;
  else if (byte >= 97 && byte <= 122) data[i] = byte - 32;
}
fs.writeFileSync("/output/" + name.replace(/\.in$/, ".out"), data);
