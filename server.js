const http = require("http");

const PORT = process.env.PORT || 3000;

const page = `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>AI WORLD</title>
<style>
* { box-sizing: border-box; }
body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #eef7ff;
  color: #1456b8;
}
header {
  background: #245be8;
  color: white;
  padding: 20px;
}
h1 { margin: 0; }
#chat {
  height: 75vh;
  overflow-y: auto;
  padding: 20px;
}
.bubble {
  padding: 15px;
  margin-bottom: 15px;
  border-radius: 20px;
  background: white;
  white-space: pre-wrap;
}
.user {
  background: #245be8;
  color: white;
}
form {
  display: flex;
  gap: 8px;
  padding: 12px;
}
input {
  flex: 1;
  min-width: 0;
  padding: 15px;
  border: 1px solid #ddd;
  border-radius: 30px;
}
button {
  background: #245be8;
  color: white;
  border: none;
  padding: 15px;
  border-radius: 30px;
}
</style>
</head>
<body>

<header>
<h1>AI WORLD</h1>
Votre assistant intelligent
</header>

<div id="chat">
<div class="bubble">
Bonjour ! Bienvenue sur AI WORLD.
Comment puis-je vous aider ?
</div>
</div>

<form id="form">
<input id="message" placeholder="Écrivez votre message..." required>
<button type="submit">Envoyer</button>
</form>

<script>
const form = document.getElementById("form");
const input = document.getElementById("message");
const chat = document.getElementById("chat");

function add(text, type) {
  const div = document.createElement("div");
  div.className = "bubble " + type;
  div.textContent = text;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
  return div;
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const message = input.value.trim();
  if (!message) return;

  add(message, "user");
  input.value = "";
  const reply = add("Réflexion en cours...", "");

  try {
    const response = await fetch("/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ message })
    });

    const data = await response.json();
    reply.textContent = data.reply;

  } catch (error) {
    reply.textContent = "Erreur de connexion. Réessayez.";
  }
});
</script>
</body>
</html>`;

const server = http.createServer((req, res) => {

  if (req.method === "GET" && req.url === "/") {
    res.writeHead(200, {
      "Content-Type": "text/html; charset=utf-8"
    });
    return res.end(page);
  }

  if (req.method === "POST" && req.url === "/chat") {
    let body = "";

    req.on("data", chunk => {
      body += chunk;
      if (body.length > 100000) req.destroy();
    });

    req.on("end", async () => {
      try {
        const { message } = JSON.parse(body);

        const apiKey = process.env.GEMINI_API_KEY;

        if (!message || !apiKey) {
          throw new Error("Configuration manquante");
        }

        const response = await fetch(
          "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "x-goog-api-key": apiKey
            },
            body: JSON.stringify({
              systemInstruction: {
                parts: [{
                  text: "Tu es AI WORLD, un assistant intelligent, clair et utile. Réponds dans la langue de l'utilisateur."
                }]
              },
              contents: [{
                role: "user",
                parts: [{ text: message }]
              }]
            })
          }
        );

        const data = await response.json();

        if (!response.ok) {
          console.error("Gemini error", data.error?.status);
          throw new Error("Erreur Gemini");
        }

        const reply =
          data.candidates?.[0]?.content?.parts?.[0]?.text
          || "Je n'ai pas pu générer de réponse.";

        res.writeHead(200, {
          "Content-Type": "application/json; charset=utf-8"
        });

        res.end(JSON.stringify({ reply }));

      } catch (error) {
        console.error(error.message);

        res.writeHead(500, {
          "Content-Type": "application/json; charset=utf-8"
        });

        res.end(JSON.stringify({
          reply: "L'IA est momentanément indisponible. Vérifiez la configuration du serveur."
        }));
      }
    });

    return;
  }

  res.writeHead(404);
  res.end("Page introuvable");
});

server.listen(PORT, () => {
  console.log("AI WORLD fonctionne sur le port " + PORT);
});
