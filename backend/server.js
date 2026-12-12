import express from "express";

const app = express();

const PORT = 4000;

const users = [
  { id: 1, name: "Alex" },
  { id: 2, name: "Nika" },
  { id: 3, name: "Giorgi" },
];

app.use(express.json());

// GET USER
app.get("/api/users/:id", (req, res) => {
  const id = Number(req.params.id);

  const user = users.find((user) => user.id === id);

  if (!user) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  res.json(user);
});

// REGISTER
app.post("/api/register", (req, res) => {
  const { name, email } = req.body;

  const newUser = {
    id: users.length + 1,
    name: name,
    email: email,
  };

  users.push(newUser);

  res.status(201).json(newUser);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
