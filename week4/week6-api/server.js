const express = require("express");
const cors = require("cors");
const app = express();
const { PrismaClient } = require("./generated/prisma");
const prisma = new PrismaClient();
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
app.get("/api/events", async (req, res) => {
    try {
        const events = await prisma.event.findMany();
        res.json(events);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch events" });
    }
});

app.get("/api/events/:id", async (req, res) => {
    try {
        const event = await prisma.event.findUnique({
            where: {
                id: Number(req.params.id)
            }
        });

        if (!event) {
            return res.status(404).json({
                message: "Event not found"
            });
        }

        res.json(event);
    } catch (error) {
        res.status(500).json({
            error: "Failed to fetch event"
        });
    }
});
app.post("/api/events", async (req, res) => {
    const { title, date } = req.body;

    if (!title || !date) {
        return res.status(400).json({
            error: "title and date are required"
        });
    }

    try {
        const event = await prisma.event.create({
            data: {
                name: title,
                date: new Date(date)
            }
        });

        res.status(201).json(event);
    } catch (error) {
        res.status(500).json({
            error: "Failed to create event"
        });
    }
});
app.put("/api/events/:id", async (req, res) => {
    try {
        const event = await prisma.event.update({
            where: { id: Number(req.params.id) },
            data: {
                name: req.body.name,
                date: new Date(req.body.date)
            }
        });

        res.json(event);
    } catch (error) {
        res.status(404).json({ error: "Event not found" });
    }
});
app.delete("/api/events/:id", async (req, res) => {
    try {
        const event = await prisma.event.delete({
            where: { id: Number(req.params.id) }
        });

        res.json(event);
    } catch (error) {
        res.status(404).json({ error: "Event not found" });
    }
});
app.listen(3000, () =>
  console.log("Server on http://localhost:3000"));