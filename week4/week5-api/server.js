const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());

app.use(express.json());
let users = [
    { id: 1, name: "Aima" },
    { id: 2, name: "Ahmed" },
    { id: 3, name: "Ali" }
];
app.get("/", (req, res) => {
    res.send("Hello from Express!");
});
app.get("/api/users", (req, res) => {
    res.json(users);
});
app.post("/api/users", (req, res) => {
    const newUser = {
        id: users.length + 1,
        name: req.body.name
    };

    users.push(newUser);
    res.status(201).json(newUser);
});

app.listen(3000, () =>
  console.log("Server on http://localhost:3000"));