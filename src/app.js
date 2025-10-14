const express = require('express');
const setupMiddlewares = require('./middlewares'); 
const errorHandler = require('./middlewares/error'); 
const notFoundHandler = require('./middlewares/404'); 

const userRoutes = require('./routes/user.routes'); 

const app = express();

setupMiddlewares(app);

app.use('/users', userRoutes)

app.use(notFoundHandler);

app.use(errorHandler);

module.exports = app;
