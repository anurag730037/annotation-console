const express = require("express");

const cors = require("cors");

const { WebSocketServer } = require("ws");

const app = express();
app.use(cors());

const PORT = 4000;

let tasks = [
    {
        id: "1",
        title: "Review Product Images",
        type: "image",
        status: "todo",
        assignee: null,
        annotationCount: "5",
        updatedAt: Date.now(),
    },
    {
        id: "2",
        title: "Audio Quality Check",
        type: "audio",
        status: "QA",
        assignee: null,
        annotationCount: "2",
        updatedAt: Date.now(),
    },
];

app.get("/api/tasks", (req, res) => {
    res.json({ tasks })
})

app.get("/api/tasks/:id", (req, res) => {
    const task = tasks.find((t => t.id === req.params.id));

    if (!task) {
        return res.status(404).json({ error: "Task not found" });
    }

    return res.json({ task });
})

app.get("/api/tasks/:id/summary", (req, res) => {
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");

    const message = [
        "Task summary started...",
        "Reviewing annotations...",
        "Generating AI insights...",
        "Done.",
    ];

    let index = 0;
    const interval = setInterval(() => {
        if (index < message.length) {
            res.write(`data: ${message[index]}\n\n`);
            index++;
        } else {
            clearInterval(interval);
            res.end();
        }
    }, 1000)

    req.on("close", () => {
        clearInterval(interval);
    });

})

const server = app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
})

const wss = new WebSocketServer({ server });

setInterval(() => {
    const randomTask = tasks[0];
    randomTask.status = "done";
    randomTask.updatedAt = Date.now();

    const event = JSON.stringify({
        type: "task.updated",
        payload: randomTask,
    });

    wss.clients.forEach((client) => {
        if (client.readyState === 1) {
            client.send(event);
        }
    })
}, 5000);