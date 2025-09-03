const express = require("express");
const app = express();
const PORT = 3000; // Porta do container

app.get("/products", (req, res) => {
  res.json([
    { id: 1, name: "Notebook" },
    { id: 2, name: "Celular" },
    { id: 3, name: "Teclado" }
  ]);
});

// Use 0.0.0.0 para aceitar conexões externas do host
app.listen(PORT, "0.0.0.0", () => {
  console.log(`ProductService rodando na porta ${PORT}`);
});
