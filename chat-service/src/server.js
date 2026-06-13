require('dotenv').config();

const http = require('http');

const {Server} = require("socket.io");

const app = require('./app');
const connectDB = require("./config/db");
const chatSocket = require("./sockets/chat.socket")

const server = http.createServer(app);

connectDB();
const io = new Server(server, {
    cors: {
        origin: "*",
    },
});

chatSocket(io)
const PORT = process.env.PORT|| 5003


server.listen(PORT,()=>{
    console.log(`chat service runing on ${PORT}`)
})


