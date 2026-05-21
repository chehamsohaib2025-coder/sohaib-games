const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
    // تحديد المسار المطلوب
    let url = req.url;
    let filePath = '';

    if (url === '/') {
        filePath = path.join(__dirname, 'index.html');
    } else if (url === '/ball') {
        filePath = path.join(__dirname, 'games', 'ball.html');
    } else if (url === '/snake') {
        filePath = path.join(__dirname, 'games', 'snake.html');
    } else {
        // للتعامل مع ملفات الصور، الـ CSS، والـ JS
        filePath = path.join(__dirname, url);
    }

    // قراءة الملف وإرساله
    fs.readFile(filePath, (err, content) => {
        if (err) {
            res.writeHead(404);
            res.end('الملف غير موجود');
        } else {
            // تحديد نوع المحتوى تلقائياً
            const ext = path.extname(filePath);
            let contentType = 'text/html';
            if (ext === '.js') contentType = 'text/javascript';
            if (ext === '.css') contentType = 'text/css';
            if (ext === '.jpg' || ext === '.jpeg') contentType = 'image/jpeg';
            if (ext === '.png') contentType = 'image/png';

            res.writeHead(200, { 'Content-Type': contentType + '; charset=utf-8' });
            res.end(content);
        }
    });
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`سيرفر ألعابك شغال الآن على http://localhost:${PORT}`);
});