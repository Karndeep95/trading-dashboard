/**
 * SPY Options Dashboard - Local Server with Finnhub Proxy
 * 
 * This tiny server does two things:
 * 1. Serves your HTML dashboard
 * 2. Proxies requests to Finnhub (bypasses CORS)
 * 
 * SETUP:
 * 1. Install Node.js from https://nodejs.org (if you don't have it)
 * 2. Open terminal/command prompt in this folder
 * 3. Run: node server.js
 * 4. Open browser to: http://localhost:3000
 */

const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const FINNHUB_KEY = 'd1q6capr01qrh89oe0lgd1q6capr01qrh89oe0m0';

// MIME types for serving files
const mimeTypes = {
    '.html': 'text/html',
    '.js': 'application/javascript',
    '.css': 'text/css',
    '.json': 'application/json',
    '.png': 'image/png',
    '.ico': 'image/x-icon'
};

const server = http.createServer((req, res) => {
    const url = new URL(req.url, `http://localhost:${PORT}`);
    
    // Enable CORS for all responses
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    
    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }

    // ========================================
    // FINNHUB API PROXY ENDPOINTS
    // ========================================
    
    // Quote endpoint: /api/quote?symbol=SPY
    if (url.pathname === '/api/quote') {
        const symbol = url.searchParams.get('symbol') || 'SPY';
        const finnhubUrl = `https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${FINNHUB_KEY}`;
        
        proxyRequest(finnhubUrl, res);
        return;
    }
    
    // Candles endpoint: /api/candles?symbol=SPY&resolution=5&from=XXX&to=XXX
    if (url.pathname === '/api/candles') {
        const symbol = url.searchParams.get('symbol') || 'SPY';
        const resolution = url.searchParams.get('resolution') || '5';
        const from = url.searchParams.get('from');
        const to = url.searchParams.get('to');
        const finnhubUrl = `https://finnhub.io/api/v1/stock/candle?symbol=${symbol}&resolution=${resolution}&from=${from}&to=${to}&token=${FINNHUB_KEY}`;
        
        proxyRequest(finnhubUrl, res);
        return;
    }

    // ========================================
    // STATIC FILE SERVER
    // ========================================
    
    // Default to index.html
    let filePath = url.pathname === '/' ? '/index.html' : url.pathname;
    filePath = path.join(__dirname, filePath);
    
    const ext = path.extname(filePath);
    const contentType = mimeTypes[ext] || 'application/octet-stream';
    
    fs.readFile(filePath, (err, content) => {
        if (err) {
            if (err.code === 'ENOENT') {
                res.writeHead(404);
                res.end('File not found');
            } else {
                res.writeHead(500);
                res.end('Server error');
            }
        } else {
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content);
        }
    });
});

// Proxy function to fetch from Finnhub
function proxyRequest(url, res) {
    https.get(url, (apiRes) => {
        let data = '';
        apiRes.on('data', chunk => data += chunk);
        apiRes.on('end', () => {
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(data);
        });
    }).on('error', (err) => {
        res.writeHead(500);
        res.end(JSON.stringify({ error: err.message }));
    });
}

server.listen(PORT, () => {
    console.log('');
    console.log('╔═══════════════════════════════════════════════════════╗');
    console.log('║     SPY OPTIONS DASHBOARD SERVER RUNNING              ║');
    console.log('╠═══════════════════════════════════════════════════════╣');
    console.log(`║  🌐 Open your browser to: http://localhost:${PORT}       ║`);
    console.log('║  📊 Real-time data powered by Finnhub                 ║');
    console.log('║  ⏹️  Press Ctrl+C to stop the server                   ║');
    console.log('╚═══════════════════════════════════════════════════════╝');
    console.log('');
});
