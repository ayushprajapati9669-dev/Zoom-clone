import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { createServer } from "node:http";
import { connectToSocket } from "./controllers/SocketManager.js";
dotenv.config();
import connectDB from "./util/dbUtil/DBConnection.js";
import userRoutes from "./routes/userRoutes.js"
const app = express();
const server = createServer(app);
const io = connectToSocket(server);
app.use(
      cors({
            origin: "http://localhost:5173",
            credentials: true,
            methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
            allowedHeaders: ["Content-Type", "Authorization"],
      })
);
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));
app.use("/api/v1/auth", userRoutes);
app.get("/", (req, res) => {
      res.json({ message: "server is running" });
});
server.listen(process.env.PORT, () => {
      console.log(`Server is running on port ${process.env.PORT}`);
      connectDB();
})