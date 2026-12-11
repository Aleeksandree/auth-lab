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
    email: "alex@example.com",
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
