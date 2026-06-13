const {io}  =require('socket.io-client');

const socket = io('http://localhost:5000',{
    path:'/api/chat/socket.io'
});

socket.on('connect', () => {
    console.log('Connected to chat service',socket.id);
    socket.emit('join', '456');
});

socket.on('receive_message', (message) => {
    console.log('Message received',message);
});