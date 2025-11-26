import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import movieRoutes from './routes/movies';

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use('/api/movies', movieRoutes);

app.get('/', (req, res) => {
    res.send('My Reading History Backend is running');
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
