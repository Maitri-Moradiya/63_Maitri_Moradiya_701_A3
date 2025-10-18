const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());

let items = [
  { id: 1, name: "Apple", qty: 10 },
  { id: 2, name: "Banana", qty: 5 },
];
let nextId = 3;

app.get("/api/items", (req, res) => res.json(items));

app.post("/api/items", (req, res) => {
  const { name, qty } = req.body;
  const item = { id: nextId++, name, qty: Number(qty) };
  items.push(item);
  res.json(item);
});

app.put("/api/items/:id", (req, res) => {
  const id = +req.params.id;
  const { name, qty } = req.body;
  const item = items.find((i) => i.id === id);
  if (!item) return res.sendStatus(404);
  item.name = name;
  item.qty = Number(qty);
  res.json(item);
});

app.delete("/api/items/:id", (req, res) => {
  const id = +req.params.id;
  items = items.filter((i) => i.id !== id);
  res.sendStatus(204);
});

app.listen(4000, () => console.log("Server running on http://localhost:4000"));
