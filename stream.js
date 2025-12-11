const fs = require('fs');

const readStream = fs.createReadStream('./docs/File.txt', { encoding: 'utf-8' });
const writeStream = fs.createWriteStream('./docs/Copyfile.txt');

// readStream.on('data', (buffer) => {
//     writeStream.write('/n New Buffer /n');
//       writeStream.write(buffer.toString());
// })  



readStream.pipe(writeStream);  


