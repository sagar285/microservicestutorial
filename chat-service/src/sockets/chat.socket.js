const Message = require('../models/message.models')


const onlineUsers = {} ;

const chatSocket = (io) =>{

    io.on('connection',(socket)=>{
        console.log('User Conected',socket.id);
        // ON MEAN LISTEN 
        // EMIT MEANS SEND
        socket.on('join',(userId)=>{
            onlineUsers[userId] =socket.id;

            console.log('Online users',onlineUsers)
        });

        socket.on('send_message',async(data)=>{

            try{
               const {senderId,receiverId,message} =data;

               const newMessage = await Message.create({
                senderId:senderId,
                receiverId:receiverId,
                message:message
               })

               const receiverSocketId = onlineUsers[receiverId];

               if(receiverSocketId){
                io.to(receiverSocketId).emit('receive_message',newMessage)
               }

               socket.emit('message_sent',newMessage)

            }catch(error){
                console.log(error.message)

            }
        })

        socket.on('disconnect',()=>{
            console.log('User disconnected',socket.id);

            for(const userId in onlineUsers){
                if(onlineUsers[userId]== socket.id){
                    delete onlineUsers[userId];
                }
            }
        })

    })

}

module.exports = chatSocket;