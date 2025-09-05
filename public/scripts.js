
const socket = io();
socket.on("number", (msg) => {
  document.getElementById("number").innerText = msg;
});
