import express from "express";

const app = express();
const PORT = 3001;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("API online 🚀");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
