const dotenv = require('dotenv');

dotenv.config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const gatewayRoutes = require('./routes/gateway.routes');
const app = express();

app.use('/api', gatewayRoutes);

app.use(cors());
app.use(helmet());
app.use(express.json());

module.exports = app;