
import { Server } from "socket.io";

// Store active connections, messages and online timestamps
const connections = {};
const messages = {};
const timeOnline = {};

export const connectToSocket = (server) => {
      const io = new Server(server, {
            cors: {
                  // Development only. Production mein specific frontend URL use karna.
                  origin: "*",
                  methods: ["GET", "POST"],
                  credentials: false,
            },
      });

      io.on("connection", (socket) => {
            console.log("User connected:", socket.id);

            // Join a video call room
            console.log("something connected");
            socket.on("join-call", (path) => {
                  if (!path || typeof path !== "string") {
                        return;
                  }

                  if (!connections[path]) {
                        connections[path] = [];
                  }

                  // Avoid duplicate entries
                  if (!connections[path].includes(socket.id)) {
                        connections[path].push(socket.id);
                  }

                  timeOnline[socket.id] = new Date();

                  // Notify users in the room
                  connections[path].forEach((socketId) => {
                        io.to(socketId).emit(
                              "user-joined",
                              socket.id,
                              connections[path]
                        );
                  });

                  // Send previous chat messages to the joining user
                  if (messages[path]) {
                        messages[path].forEach((message) => {
                              io.to(socket.id).emit(
                                    "chat-message",
                                    message.data,
                                    message.sender,
                                    message["socket-id-sender"]
                              );
                        });
                  }
            });

            // WebRTC signaling
            socket.on("signal", (toId, message) => {
                  if (!toId || !message) {
                        return;
                  }

                  io.to(toId).emit("signal", socket.id, message);
            });

            // Chat messages
            socket.on("chat-message", (data, sender) => {
                  const matchingRoom = Object.keys(connections).find((room) =>
                        connections[room].includes(socket.id)
                  );

                  if (!matchingRoom) {
                        return;
                  }

                  if (!messages[matchingRoom]) {
                        messages[matchingRoom] = [];
                  }

                  const message = {
                        sender,
                        data,
                        "socket-id-sender": socket.id,
                  };

                  messages[matchingRoom].push(message);

                  console.log("Chat message:", sender, data);

                  // Broadcast the message to everyone in the room
                  connections[matchingRoom].forEach((socketId) => {
                        io.to(socketId).emit(
                              "chat-message",
                              data,
                              sender,
                              socket.id
                        );
                  });
            });

            // Handle disconnection
            socket.on("disconnect", () => {
                  console.log("User disconnected:", socket.id);

                  const joinedRooms = Object.keys(connections);

                  for (const room of joinedRooms) {
                        const index = connections[room].indexOf(socket.id);

                        if (index !== -1) {
                              // Remove user from the room
                              connections[room].splice(index, 1);

                              // Notify remaining users
                              connections[room].forEach((socketId) => {
                                    io.to(socketId).emit("user-left", socket.id);
                              });

                              // Remove empty room and its message history
                              if (connections[room].length === 0) {
                                    delete connections[room];
                                    delete messages[room];
                              }
                        }
                  }

                  // Remove online timestamp
                  delete timeOnline[socket.id];
            });
      });

      return io;
};
