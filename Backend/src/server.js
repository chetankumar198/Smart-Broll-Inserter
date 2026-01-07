import express from "express";
import cors from "cors";
import planRoutes from "./routes/plan.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/plan", planRoutes);

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
export default app;