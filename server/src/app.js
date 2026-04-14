import express from 'express';
import morgan from 'morgan';
import routes from './routes/index.js';
import cookieParser from 'cookie-parser';


const app = express();

app.use(cookieParser());
app.use(express.json());
app.use(morgan('dev'));

app.get('/', (req, res) => {
  res.send('Hello, World!');
});
app.use('/api', routes);

export default app;