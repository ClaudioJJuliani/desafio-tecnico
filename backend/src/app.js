import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import routes from './routes/index.js';
import errorHandler from './middlewares/errorHandler.js';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', routes);

// Error Handler
app.use(errorHandler);

export default app;
