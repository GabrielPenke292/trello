import express from "express";
import cors from "cors";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API online 🚀");
});

app.get("/projects", (req, res) => {
  res.json([
    { id: 1, name: "Projeto Exemplo", columns: ["A Fazer", "Em Progresso", "Concluído"] }
  ]);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
