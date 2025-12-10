//part 3
//Exreact headers and convert to lowercase 
// Grab the first row (the headers)

const table = [
  ['ID', 'Name', 'Occupation', 'Age'],
  ['42', 'Bruce', 'Knight', '41'],
  ['57', 'Bob', 'Fry Cook', '19'],
  ['63', 'Blaine', 'Quiz Master', '58'],
  ['98', 'Bill', 'Doctor’s Assistant', '26']
];
const headersRow = table[0];

// Convert each header to lowercase
const headers = headersRow.map(function(header) {
  return header.toLowerCase();
});

//console.log(headers);

//Step 2: Use slice to skip the header row
const dataRows = table.slice(1);


// Step 3: Transform each row into an object
const objects = []; // empty array to hold all row objects

for (let i = 0; i < dataRows.length; i++) {
  const row = dataRows[i];   
  const obj = {};            

  // Loop through each column in the row
  for (let j = 0; j < headers.length; j++) {
    const key = headers[j];  
    const value = row[j];    
    obj[key] = value;        
  }

  // Push the finished object into the objects array
  objects.push(obj);
}
 
 // store in an array
console.log(objects);
