const http = require("http");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "text/html; charset=utf-8"
  });

  res.end(`
<!DOCTYPE html>
<html lang="fr">
<head>
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>AI WORLD</title>

<style>
* { box-sizing: border-box; }

body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #f0f7ff;
  color: #1456b8;
}

header {
  background: #2563eb;
  color: white;
  padding: 18px;
  font-size: 24px;
  font-weight: bold;
}

header small {
  display: block;
  font-size: 13px;
  font-weight: normal;
}

#chat {
  padding: 20px;
  padding-bottom: 90px;
}

.message {
  background: white;
  padding: 15px;
  border-radius: 15px;
  margin-bottom: 12px;
  overflow-wrap: anywhere;
}

.user {
  background: #2563eb;
  color: white;
}

form {
  position: fixed;
  bottom: 0;
  width: 100%;
  display: flex;
  gap: 8px;
  padding: 12px;
  background: white;
}

input {
  flex: 1;
  min-width: 0;
  padding: 14px;
  border: 1px solid #ddd;
  border-radius: 25px;
  font-size: 16px;
}

button {
  border: none;
  background: #2563eb;
  color: white;
  padding: 12px 18px;
  border-radius: 25px;
}
</style>
</head>

<body>
<header>
  AI WORLD
  <small>Votre assistant intelligent</small>
</header>

<div id="chat">
  <div class="message">
    Bonjour ! Bienvenue sur AI WORLD.
    Comment puis-je vous aider ?
  </div>
</div>

<form id="form">
  <input id="message"
    placeholder="Écrivez votre message..."
    autocomplete="off">
  <button type="submit">Envoyer</button>
</form>

<script>
const form = document.getElementById("form");
const input = document.getElementById("message");
const chat = document.getElementById("chat");

function addMessage(text, user) {
  const div = document.createElement("div");
  div.className = user ? "message user" : "message";
  div.textContent = text;
  chat.appendChild(div);
}

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const text = input.value.trim();
  if (!text) return;

  addMessage(text, true);
  input.value = "";

  addMessage(
    "Votre message a bien été reçu. " +
    "L'intelligence artificielle sera bientôt connectée.",
    false
  );

  window.scrollTo(0, document.body.scrollHeight);
});
</script>

</body>
</html>
  `);
});

server.listen(PORT, () => {
  console.log("AI WORLD lancé !");
});
