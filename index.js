const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Backend is LIVE 🚀");
});

app.get("/user", (req, res) => {
  res.json({ name: "Dummy User", role: "Tester" });
});

const PORT = process.env.PORT || 8080;
app.listen(PORT);
console.log(`Server is running on port ${PORT}`);
