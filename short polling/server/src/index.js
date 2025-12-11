import express from "express";
import cors from "cors";

const app = express();
const PORT = 8080;

app.use(
  cors({
    origin: ["http://localhost:5173"],
  })
);

app.get("/data", (req, res) => {
  return res.status(200).json({ message: "data sent successfully" });
});

app.listen(PORT, () => console.log(`listening on port: ${PORT}`));
