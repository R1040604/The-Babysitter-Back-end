// We halen de functie createServer op uit Node.js.
import { createServer } from 'node:http';

// We maken een server aan.
const server = createServer((req, res) => {
  // We zeggen dat het antwoord gewone tekst bevat.
  res.writeHead(200, { 'Content-Type': 'text/plain' });

  // We sturen een antwoord terug naar de browser.
  res.end('Hello World!\n');
});

// We starten de server op poort 3000.
server.listen(3000, '127.0.0.1', () => {
  console.log('Listening on http://127.0.0.1:3000');
});