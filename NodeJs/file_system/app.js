const fs = require("fs");

// fs.writeFileSync("./demo.txt", "This is the first line");

data = fs.readFileSync("./demo.txt", "utf-8");
console.log(data);
