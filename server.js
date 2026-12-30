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
        body {
          font-family: Arial;
          background: #f0f7ff;
          text-align: center;
          padding: 30px;
          color: #1456b8;
        }
        h1 { font-size: 40px; }
      </style>
    </head>
    <body>
      <h1>AI WORLD</h1>
      <p>Bienvenue sur notre plateforme IA</p>
      <p>Serveur connecté avec succès !</p>
    </body>
    </html>
  `);
});

server.listen(PORT, () => {
  console.log("AI WORLD lancé !");
});
