const express = require('express');
const morgan = require('morgan');
const responseTime = require('response-time');

const securityMiddleware = require('./security');
const corsMiddleware = require('./cors'); 

function setupMiddlewares(app) {

    app.use(securityMiddleware);
    app.use(corsMiddleware);

    app.use(morgan('dev'));
    app.use(responseTime());

    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));

}

module.exports = setupMiddlewares;