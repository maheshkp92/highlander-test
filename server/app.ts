import express from 'express';
import type { Request, Response } from 'express';
// import elasticClient from './elastic';

const app = express();
app.use(express.json());

app.post('/api/log', (req: Request, res: Response): void => {
    // handle logs here
    console.log(req.body);
    res.sendStatus(200);
});

app.listen(3001, () => console.log('Server running on port 3001'));