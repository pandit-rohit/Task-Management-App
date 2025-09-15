import express from "express";
import ConnectionDB from "./ConnectionDB.js";
import noteRoutes from "./routes/NoteRoute.js";
import cors from "cors";
const app = express();

ConnectionDB();

app.get("/", (req, res) => {
  res.send("Hello World! : ROHIT SHARMA " );
}
);
app.use(express.json());
app.use(cors())
app.use("/api/v1/noteapp", noteRoutes);

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
}
);