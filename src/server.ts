import express, { Request, Response, NextFunction } from 'express';
import path from 'path';

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from React build
app.use(express.static(path.join(__dirname, '../client/build')));

// Country greetings API endpoints
const greetings: Record<string, string> = {
    germany: 'Hallo!',
    spain: '¡Hola!',
    france: 'Bonjour!',
    italy: 'Ciao!',
    japan: 'こんにちは!',
    china: '你好!',
    russia: 'Привет!',
    usa: 'Hello!',
    uk: 'Hello!',
    brazil: 'Olá!'
};

// API endpoint for country greetings - must be before catch-all route
app.get('/:country', (req: Request, res: Response, next: NextFunction) => {
    const country = req.params.country.toLowerCase();
    const greeting = greetings[country];
    
    if (greeting) {
        res.json({ greeting: greeting, country: country });
    } else {
        // If no greeting found, pass to next handler (React app)
        next();
    }
});

// Serve React app for all other routes
app.get('*', (req: Request, res: Response) => {
    res.sendFile(path.join(__dirname, '../client/build/index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log(`API endpoint example: http://localhost:${PORT}/germany`);
});
