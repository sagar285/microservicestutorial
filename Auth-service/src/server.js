require('dotenv').config();

const app = require('./app');
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth.routes');
const { connectRabbitMQ } = require('./rabbitmq/publisher');

app.use('/api/auth', authRoutes);

connectDB();
connectRabbitMQ();

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
    console.log(`Auth service is running on port ${PORT}`);
});