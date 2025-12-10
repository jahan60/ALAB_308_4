//part 1

let str = `ID,Name,Occupation,Age\n42,Bruce,Knight,41\n57,Bob,Fry Cook,19\n63,Blaine,Quiz Master,58\n98,Bill,Doctor’s Assistant,26`;


// Step 1: Split the string into rows
let rows = str.split("\n");

// Step 2: Extract headers (first row)
let headers = rows[0].split(",");

// Step 3: Loop through the rest of the rows and convert each into an object
let people = [];

for (let i = 1; i < rows.length; i++) {
  let values = rows[i].split(",");
  let person = {};

  for (let j = 0; j < headers.length; j++) {
    person[headers[j]] = values[j];
  }

  people.push(person);
}

// Step 4: Display the result
for (let person of people) {
  console.log(person);
}