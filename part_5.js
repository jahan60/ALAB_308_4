//part 5
let people = [
  { id: "42", name: "Bruce", occupation: "Knight", age: "41" },
  { id: "48", name: "Barry", occupation: "Runner", age: "25" },
  { id: "57", name: "Bob", occupation: "Fry Cook", age: "19" },
  { id: "63", name: "Blaine", occupation: "Quiz Master", age: "58" },
  { id: "7", name: "Bilbo", occupation: "None", age: "111" }
];

// Step 1: Extract headers
const headers_ = Object.keys(people[0]);
const row_s = [];
for (let i = 0; i < people.length; i++) {
  const person = people[i];
  const row = [];
  for (let j = 0; j < headers_.length; j++) {
    const key = headers_[j];     
    row.push(person[key]);      // push the value for this key
  }
  row_s.push(row);               // add the row to rows
}

// Step 3: Combine into CSV string
let csv = headers_.join(",");    // start with header row
for (let i = 0; i < row_s.length; i++) {
  csv += "\n" + row_s[i].join(","); // add each row
}

console.log(csv);


