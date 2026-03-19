import express, {Request, Response} from 'express';

const app = express();
const port = 8000;

// Use JSON middleware
app.use(express.json());

// Root GET route
app.get('/', (req: Request, res: Response) => {
    res.json({message: 'Welcome to the classroom API!'});
});

// Start the server
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});
