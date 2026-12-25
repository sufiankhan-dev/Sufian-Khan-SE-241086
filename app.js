// DevOps Lecture 08 - CI/CD with GitHub Actions
// Student: Sufian Khan | Roll Number: SE-241086

const http = require('http');

const PORT = process.env.PORT || 3000;
const MESSAGE = 'Hello from Sufian Khan (SE-241086) - updated response, deployed automatically by GitHub Actions!';

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end(MESSAGE + '\n');
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
