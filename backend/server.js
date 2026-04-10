import express from 'express';
import cors from 'cors';
import taskRoutes from "./routes/taskRoutes.js";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.use("/", taskRoutes)

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
});
