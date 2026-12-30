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
let events = [
    { id: 1, name: "Web Development Workshop" },
    { id: 2, name: "MIS Student Meeting" },
    { id: 3, name: "JavaScript Training" }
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
app.get("/api/events", (req, res) => {
    res.json(events);
});

app.get("/api/events/:id", (req, res) => {
    const event = events.find(e => e.id === Number(req.params.id));

    if (!event) {
        return res.status(404).json({ message: "Event not found" });
    }

    res.json(event);
});

app.listen(3000, () =>
  console.log("Server on http://localhost:3000"));