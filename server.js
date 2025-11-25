// Load .env
require('dotenv').config();

// HTTP Protocol
const http = require('http');

// Express Config
const express = require('express');

// Body Json
const bodyParser = require('body-parser');

// CORS
const cors = require('cors');

// Start App
const app = express();

// Server Port
const port = process.env.PORT || 8080;

// Host Name
const hostname = process.env.HOSTNAME || 'https://rating-api.strategicexpert.net';

// CORS Options
const corsOptions = {
    origin: true,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Authorization', 'Content-Type', 'account_email']
};

// Apply CORS Middleware
app.use(cors(corsOptions));

// Middleware
app.use(express.json());
app.use(bodyParser.json());
app.use(express.urlencoded({
    extended: true, verify: (req, res, buf) => {
        req.body = qs.parse(buf.toString());
    }
}));

// Routes
const roleRouter = require('./routes/role.route');
app.use('/roles', roleRouter);

const hospitalRouter = require('./routes/hospital.route');
app.use('/hospitals', hospitalRouter);

const userRouter = require('./routes/user.route');
app.use('/users', userRouter);

const comptancyRouter = require('./routes/comptancy.route');
app.use('/competencies', comptancyRouter);

const behaviorRouter = require('./routes/behavior.route');
app.use('/behaviors', behaviorRouter);

const resultRouter = require('./routes/result.route');
app.use('/results', resultRouter);

const scoreRouter = require('./routes/score.route');
app.use('/scores', scoreRouter);

// Create Server
const server = http.createServer(app);

// Run Server
server.listen(port, hostname, () => {
    console.log(`Server Running At ${hostname}:${port}`);
});

// Exporting App
module.exports = app;