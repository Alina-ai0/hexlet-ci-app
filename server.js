const http = require("node:http");

const server = http.createServer((request, response) => {
  response.end("ready");
});

server.listen(8000, "127.0.0.1");
