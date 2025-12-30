import { readFile } from 'node:fs';
import { createServer } from 'node:http';

const server = createServer((req, res) => {
  let filePath = '';

  switch (req.url) {
    case '/':
      filePath = './index.html';
      break;
    case '/about':
      filePath = './about.html';
      break;
    case '/contact-me':
      filePath = './contact-me.html';
      break;
    default:
      filePath = './404.html';
      res.writeHead(404, { 'Content-Type': 'text/html' });
      break;
  }

  readFile(filePath, 'utf-8', (err, content) => {
    if (err) {
      res.writeHead(500)
      res.end('Error interno del servidor')
      return
    }

    res.end(content)
  })
});

const PORT = 8081;

server.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
