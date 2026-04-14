const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/feedback", (req, res) => {
  console.log(req.body);
  res.json({ message: "Data received" });
});

app.listen(5000, () => console.log("Server running"));