const express = require('express');
const path = require('path');
const app = express();
const errorHandler = require('./helpers/error-handler');
const authRoute = require('./routes/auth.route')
const userRoutes = require('./routes/user.route');
const categoryRoutes = require('./routes/category.route');
const authGuard = require('./guards/auth.guard');
const bookRoute = require('./routes/book.route')
const memberRoute = require('./routes/member.route')
const borrowingRoute = require('./routes/borrowing.route')
const reportRoute = require('./routes/report.route')
const uploadRoutes = require('./routes/upload.route');


const  qs  = require('qs');
const morgan = require("morgan")
const cookieParser = require('cookie-parser');
const { default: helmet } = require("helmet")
const { default: rateLimit } = require("express-rate-limit")
const cors = require('cors')

const allowedOrigins = [
    process.env.LOCAL_DOMAIN,
    process.env.CLIENT_DOMAIN,
    'http://localhost:5173',
        'http://127.0.0.1:5173',
        'http://localhost:5174',
        'http://127.0.0.1:5174',
]

app.use(cors({
    origin: (origin, callback) => {
        console.log('origin:',origin)
        if(!origin || allowedOrigins.includes(origin)){
            callback(null, true)
        }else{
            callback(new Error("Not allowed by CORS"))
        }
    },
    credentials: true,
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
    exposedHeaders: ['Set-Cookie', 'Authorization']
}))


app.set('query parser', (queryString) => {
    return qs.parse(queryString, {
        decoder: (value) => {
            const num = Number(value);
            return isNaN(num) ? value : num;
        }
    });
})
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 1000,
    message: {
        success: false,
        error: 'Too many requests from this IP, please try again!'
    }
})
app.use(limiter)
app.use(helmet({crossOriginResourcePolicy: false}))
app.use(morgan( process.env.NODE_ENV === "production" ? 'combined' : 'dev'))
app.use(cookieParser());
app.use(express.json());
app.use('/upload', express.static(path.join(__dirname, 'upload')));
app.use('/api/auth', authRoute);
app.use('/api/user', authGuard, userRoutes);
app.use('/api/category', authGuard, categoryRoutes);
app.use('/api/book', authGuard, bookRoute)
app.use('/api/member', authGuard, memberRoute)
app.use('/api/borrowing', authGuard, borrowingRoute)
app.use('/api/report', authGuard, reportRoute)
app.use('/api/upload', authGuard, uploadRoutes)
app.use(errorHandler)

module.exports = app;