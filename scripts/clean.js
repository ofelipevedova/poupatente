const fs = require('fs');
const path = require('path');

const outputDirectory = path.resolve(__dirname, '..', 'dist');
fs.rmSync(outputDirectory, { recursive: true, force: true });
