import { Router, Request, Response } from 'express';
import axios from 'axios';

const router = Router();

router.get('/search', async (req: Request, res: Response) => {
    const query = req.query.query as string;

    if (!query) {
        res.status(400).json({ error: 'Query parameter is required' });
        return;
    }

    const apiKey = process.env.TMDB_API_KEY;
    if (!apiKey) {
        // For development/demo purposes if no key is provided, return a mock response or error
        console.warn('TMDB_API_KEY is not set');
        // res.status(500).json({ error: 'Server configuration error: TMDB_API_KEY missing' });
        // return;
    }

    try {
        // If we have a key, call TMDB. 
        // If not, and for the sake of this exercise if the user hasn't provided one, 
        // we might want to fail gracefully or mock. 
        // For now, let's assume the user will provide it or we fail.

        if (!apiKey) {
            throw new Error("TMDB_API_KEY not configured");
        }

        const response = await axios.get(`https://api.themoviedb.org/3/search/movie`, {
            params: {
                api_key: apiKey,
                query: query,
            },
        });

        res.json(response.data);
    } catch (error: any) {
        console.error('Error fetching data from TMDB:', error.message);
        res.status(500).json({ error: 'Failed to fetch data from TMDB' });
    }
});

export default router;
