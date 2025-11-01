const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('.'));

// Kodi addon API endpoints
app.get('/api/addon/:name/search/:query', async (req, res) => {
    const { name, query } = req.params;
    
    // Simulate addon search results
    const results = [
        { title: `${query} 2022 1080p`, sources: ['RD', 'PM', 'AD'], size: '2.1GB' },
        { title: `${query} 2022 720p`, sources: ['RD', 'PM'], size: '1.4GB' },
        { title: `${query} 2022 4K`, sources: ['RD'], size: '8.2GB' }
    ];
    
    res.json({ addon: name, results });
});

app.get('/api/addon/:name/resolve/:title', async (req, res) => {
    const { name, title } = req.params;
    
    // Simulate source resolution
    setTimeout(() => {
        res.json({
            addon: name,
            title,
            stream: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
            quality: '1080p',
            source: 'Real-Debrid'
        });
    }, 2000);
});

app.listen(3003, () => console.log('Kodi Web Player on http://localhost:3003'));