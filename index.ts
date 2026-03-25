import express from "express";

const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.get("/users/:id", (req, res) => {
  const query = `SELECT * FROM users WHERE id = ${req.params.id}`;
  res.json({ query });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
