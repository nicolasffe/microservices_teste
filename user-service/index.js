const express = require("express");
const app = express();
const PORT = 3000; // Porta do container

app.get("/users", (req, res) => {
  res.json([
    { id: 1, name: "Nícolas" },
    { id: 2, name: "Fernanda" },
    { id: 3, name: "João" }
  ]);
});

// Use 0.0.0.0 para aceitar conexões externas
app.listen(PORT, "0.0.0.0", () => {
  console.log(`UserService rodando na porta ${PORT}`);
});
