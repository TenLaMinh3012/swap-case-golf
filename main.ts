const fs = require("node:fs");
const name = fs.readdirSync("/input")[0];
const data = fs.readFileSync("/input/" + name);
fs.writeFileSync(
  "/output/" + name.replace(/\.in$/, ".out"),
  data.map((byte) =>
    byte > 64 && byte < 91 ? byte + 32 : byte > 96 && byte < 123 ? byte - 32 : byte
  )
);
