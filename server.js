const path = require("path");
const express = require("express");
const app = express();

// Create HTTP server from the app and attach socket.io
const http = require("http").createServer(app);
const io = require("socket.io")(http);

const PORT = 3000;

// serve static files (so /public/index.html works)
app.use(express.static("public"));

// (Keep your Week6 routes if you have them)
try { app.use("/api/hello", require("./routes/hello")); } catch {}
try { app.use("/api", require("./routes/calc")); } catch {}

// Optional: explicit root → serves public/index.html
app.get("/", (_req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Sockets: on connect, emit a random number every second
io.on("connection", (socket) => {
  console.log("a user connected");

  const timer = setInterval(() => {
    socket.emit("number", Math.floor(Math.random() * 10));
  }, 1000);

  socket.on("disconnect", () => {
    clearInterval(timer);
    console.log("user disconnected");
  });
});

// Start with http.listen (NOT app.listen)
http.listen(PORT, () => {
  console.log(`Server with sockets running at http://localhost:${PORT}`);
});
