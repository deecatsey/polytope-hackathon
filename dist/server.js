"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const path_1 = __importDefault(require("path"));
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3000;
// Serve static files from React build
app.use(express_1.default.static(path_1.default.join(__dirname, '../client/build')));
// Country greetings API endpoints
const greetings = {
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
app.get('/:country', (req, res, next) => {
    const country = req.params.country.toLowerCase();
    const greeting = greetings[country];
    if (greeting) {
        res.json({ greeting: greeting, country: country });
    }
    else {
        // If no greeting found, pass to next handler (React app)
        next();
    }
});
// Serve React app for all other routes
app.get('*', (req, res) => {
    res.sendFile(path_1.default.join(__dirname, '../client/build/index.html'));
});
// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log(`API endpoint example: http://localhost:${PORT}/germany`);
});
