import express from 'express';

const app = express();

// API endpoint with potential issues
app.get('/users/:id', async (req, res) => {
  const query = `SELECT * FROM users WHERE id = ${req.params.id}`;
  const result = await db.query(query);
  res.json(result);
});

app.post('/upload', (req, res) => {
  const filename = req.body.filename;
  const path = `/uploads/${filename}`;
  fs.writeFileSync(path, req.body.data);
  res.json({ path });
});

app.get('/redirect', (req, res) => {
  res.redirect(req.query.url as string);
});

export default app;
