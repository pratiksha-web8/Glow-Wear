import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import cors from "cors";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const httpServer = createServer(app);
  const io = new Server(httpServer, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"]
    }
  });

  app.use(cors());
  app.use(express.json());

  // Database Initialization (Mock for demo)
  const users = [];
  const orders = [];
  const messages = [];
  const designs = [];

  // Auth Routes
  app.post("/api/auth/register", async (req, res) => {
    const { email, name } = req.body;
    const newUser = { id: Date.now().toString(), email, name, role: 'user' };
    users.push(newUser);
    res.json({ message: "User registered", user: newUser });
  });

  // Custom Design Routes
  app.post("/api/designs", (req, res) => {
    const design = { 
      id: Date.now().toString(), 
      ...req.body, 
      status: 'pending',
      createdAt: new Date().toISOString() 
    };
    designs.push(design);
    res.json({ message: "Design submitted successfully", design });
  });

  app.get("/api/designs", (req, res) => {
    res.json(designs);
  });

  app.post("/api/auth/login", (req, res) => {
    const { email } = req.body;
    const user = users.find(u => u.email === email);
    if (user) {
      res.json({ message: "Login successful", user });
    } else {
      res.status(401).json({ message: "Invalid credentials" });
    }
  });

  // Admin Analytics
  app.get("/api/admin/analytics", (req, res) => {
    res.json({
      totalOrders: orders.length,
      revenue: orders.reduce((acc, o) => acc + o.total, 0),
      activeUsers: users.length,
      commissionRate: 15
    });
  });

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "Glow Wear API is running" });
  });

  io.on("connection", (socket) => {
    console.log("A user connected:", socket.id);

    socket.on("join_chat", (room) => {
      socket.join(room);
    });

    socket.on("send_message", (data) => {
      messages.push(data);
      io.to(data.room).emit("receive_message", data);
    });

    socket.on("typing", (data) => {
      socket.to(data.room).emit("user_typing", data);
    });

    socket.on("disconnect", () => {
      console.log("User disconnected");
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  const PORT = 3000;
  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
