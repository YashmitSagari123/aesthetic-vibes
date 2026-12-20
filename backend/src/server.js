import express from "express";
import cors from "cors";
import "dotenv/config";

const PORT = process.env.PORT;
const app = express();
app.use(cors());

app.get("/api/health", (req, res) => {
  res.status(200).json({ msg: "200 OK" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});