const express = require("express");
const cors = require("cors");
const markupRoutes = require("./routes/markupRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/markup", markupRoutes);

app.get("/", (req, res) => {
  res.json({
    mensagem: "API de cálculo de MarkUp funcionando!",
  });
});

const PORT = 3001;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
  });
}

module.exports = app;