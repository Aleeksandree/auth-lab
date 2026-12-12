import express from "express";

const app = express();

const PORT = 4000;

app.get("/", (req, res) => {
  res.send("hello from backend");
});
app.get("/about", (req, res) => {
  res.send("This is Auth Lab Backend");
});

app.get("/api/user", (req, res) => {
  res.json({
    id: 1,
    name: "alex",
    age: "20",
    email: "alex@example.com",
  });
});

// REQ QUERY

app.get("/api/search", (req, res) => {
  console.log(req.query);

  res.json(req.query);
});
// REQ PARAMS
app.get("/api/users/:id", (req, res) => {
  console.log(req.params);

  res.json(req.params);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
