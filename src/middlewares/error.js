function errorHandler(err, req, res, next) {
    console.error('SERVER ERROR:', err.stack);

    const statusCode = err.statusCode || res.statusCode !== 200 ? res.statusCode : 500;
    res.status(statusCode);

    const isProduction = process.env.NODE_ENV === 'production';
    
    res.json({
        status: 'error',
        message: err.message,
        stack: isProduction ? 'Stack trace hidden in production' : err.stack,
    });
}

module.exports = errorHandler;
