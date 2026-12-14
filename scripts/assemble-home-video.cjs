// Keep source parts outside public. Serve one seekable static MP4.
const fs = require('node:fs');
const { createHash } = require('node:crypto');
const source = 'media/how-star-works';
const parts = fs.readdirSync(source).filter(name => /^part-\d+$/.test(name)).sort();
const movie = Buffer.concat(parts.map(name => fs.readFileSync(source + '/' + name)));
if (createHash('sha256').update(movie).digest('hex') !== 'f512fa0cd617010831d7eb358c24c7f46962493fd0d5a49b2616627ae0801daf') {
  throw new Error('Incomplete or changed How STAR works video');
}
fs.mkdirSync('public/video', { recursive: true });
fs.writeFileSync('public/video/how-star-works.mp4', movie);
