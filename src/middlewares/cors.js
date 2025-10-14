const cors = require('cors');

const allowedOrigins = [
    'http://localhost:3000', 
    'https://your-production-app.com', 
];

const corsOptions = {
    origin: (origin, callback) => {
        
        if (!origin) return callback(null, true);

        if (allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    credentials: true, 
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept', 'Origin'],
};

module.exports = cors(corsOptions);