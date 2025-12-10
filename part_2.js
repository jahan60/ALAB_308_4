//part 2


let str = `ID,Name,Occupation,Age\n42,Bruce,Knight,41\n57,Bob,Fry Cook,19\n63,Blaine,Quiz Master,58\n98,Bill,Doctor’s Assistant,26`;

//step 1 -----spilt in to rows
const rows = str.trim().split("\n");
console.log(rows)

//step 2--- convert each row into an array of columns
// Create a new array to hold the table
const table = [];

// Loop through each row string
for (let i = 0; i < rows.length; i++) {
  const row = rows[i];              
  const columns = row.split(",");   
  table.push(columns);              
}

console.log(table);

//step 3------ calculate number of columns from the first row

const numColumns = table[0].length;

//step 4------- cache the 2D array 

const csvData = table;
console.log("Number of columns:", numColumns);
console.log("CSV as 2D array:", csvData);




