const {io}  =require('socket.io-client');

const socket = io('http://localhost:5000',{
    path:'/api/chat/socket.io'
});

socket.on('connect', () => {
    console.log('Connected to chat service',socket.id);

    socket.emit('send_message',{
        senderId: '123',
        receiverId: '456',
        message: 'Hello, i am fine i hope you will be fine'
    });
});

socket.on('message_sent', (message) => {
    console.log('Message sent',message);
});

socket.on('receive_message', (message) => {
    console.log('Message received',message);
});