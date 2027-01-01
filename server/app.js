const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');


const healthRoutes = require('./routes/healthRoutes');
const postRoutes = require('./routes/postRoutes');
const newsletterRoutes = require('./routes/newsletterRoutes');
const contactRoutes = require('./routes/contactRoutes');

const notFoundMiddleware = require('./middlewares/notFoundMiddleware');
const errorHandlerMiddleware = require('./middlewares/errorMiddleware');
const AppError = require('./utils/AppError');

const app = express();

/* ------------------------------------------------------------------ */
/* Config                                                              */
/* ------------------------------------------------------------------ */

const isDevelopment = process.env.NODE_ENV === 'development';

const allowedOrigins = Object.freeze(
  (
    process.env.CLIENT_ORIGIN ||
    'http://localhost:4321,https://riajhasan25.github.io'
  )
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),
);

/* ------------------------------------------------------------------ */
/* Security middleware                                                 */
/* ------------------------------------------------------------------ */

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: 'Too many requests from this IP, please try again in 15 minutes!',
});

const corsOptions = {
  credentials: false,
  origin(origin, callback) {
    const isAllowed =
      !origin ||
      allowedOrigins.includes('*') ||
      allowedOrigins.includes(origin);

    if (isAllowed) return callback(null, true);

    return callback(new AppError('Origin is not allowed by CORS.', 403));
  },
};

/* ------------------------------------------------------------------ */
/* Global middleware                                                   */
/* ------------------------------------------------------------------ */

app.set('trust proxy', 1);
app.use(helmet());

if (isDevelopment) {
  app.use(morgan('dev'));
}

app.use(cors(corsOptions));
app.use(express.json({ limit: '20kb' }));
app.use('/api', apiLimiter);

/* ------------------------------------------------------------------ */
/* 🛣️ 3. API ROUTES & ROUTING                                                          */
/* ------------------------------------------------------------------ */

app.use('/api/health', healthRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/newsletter', newsletterRoutes);
app.use('/api/contact', contactRoutes);

/* ------------------------------------------------------------------ */
/* 🚨 4. ERROR HANDLING MIDDLEWARES                                                    */
/* ------------------------------------------------------------------ */

app.use(notFoundMiddleware);
app.use(errorHandlerMiddleware);

module.exports = app;
