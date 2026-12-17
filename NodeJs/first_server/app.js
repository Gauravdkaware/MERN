const http = require("http");

const server = http.createServer((req, res) => {
  res.end("My First Server");
});

server.listen(7001, () => {
  console.log("Server RUNNING");
});
