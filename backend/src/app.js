import express from "express";
import cors from "cors";
import productRoutes from "./routes/Items.router.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.status(200).json({ msg: "200 OK" });
});

app.use("/api/items", productRoutes);

export default app;
