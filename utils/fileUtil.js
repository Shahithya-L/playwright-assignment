import fs from 'fs';

export async function writeToFile(data, fileName) {
  fs.writeFileSync(fileName, JSON.stringify(data, null, 2));
}