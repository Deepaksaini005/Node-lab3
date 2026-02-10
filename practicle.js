import { readFile } from 'fs';
const fileName = 'studentdata.txt';

console.log('---- Program started ----');

readFile(fileName, 'utf8', (err, data) => {
  if (err) {
    if (err.code === "ENOENT") {
      console.log(`status: 404. The file "${fileName}" does not exist`);
    } else {
      console.error("An unexpected error occurred:", err.message);
    }
    return; // Exit callback on error
  }

  console.log("-- File read successfully --");
  console.log("File Content:", data);
});

console.log("-- Program continuing (non-blocking) --");
console.log(
  "The event loop is still running while the file is being read..."
);


