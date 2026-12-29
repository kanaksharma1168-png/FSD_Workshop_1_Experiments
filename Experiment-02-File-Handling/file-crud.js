
const fs = require('fs');

// 1. Create a file
fs.writeFileSync(
    'sample.txt',
    'Hello! Welcome to Node.js File Handling.'
);

console.log('File created successfully.');

// 2. Read the file
const data = fs.readFileSync('sample.txt', 'utf8');

console.log('File content:', data);

// 3. Append data to the file
fs.appendFileSync(
    'sample.txt',
    '\nThis is the appended text.'
);

console.log('Data appended successfully.');

// 4. Read updated content
const updatedData = fs.readFileSync('sample.txt', 'utf8');

console.log('Updated file content:');
console.log(updatedData);

// 5. Rename the file
fs.renameSync('sample.txt', 'updated.txt');

console.log('File renamed successfully.');

// 6. Delete the file
fs.unlinkSync('updated.txt');

console.log('File deleted successfully.');
