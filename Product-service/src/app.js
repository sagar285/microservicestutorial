const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const app = express();
const productRoutes = require('./routes/product.routes');

app.use(express.json());
app.use('/api/product', productRoutes);
app.use(cors());
app.use(helmet());

module.exports = app;