const http = require("http");
const url = require("url");

const server = http.createServer((req, res) => {

  const parsedUrl = url.parse(req.url, true);

  if (req.method === "GET" && parsedUrl.pathname === "/user") {
    const name = parsedUrl.query.name || "Guest";

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({
      message: "User details fetched",
      name: name
    }));
  }

  else if (req.method === "POST" && parsedUrl.pathname === "/user") {
    let body = "";

    req.on("data", chunk => {
      body += chunk;
    });

    req.on("end", () => {
      const userData = JSON.parse(body);

      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({
        message: "User created successfully",
        data: userData
      }));
    });
  }

  else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Route not found");
  }
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000/");
});