//part 4
// Starting array from Part 3
let people = [
  { id: "42", name: "Bruce", occupation: "Knight", age: "41" },
  { id: "57", name: "Bob", occupation: "Fry Cook", age: "19" },
  { id: "63", name: "Blaine", occupation: "Quiz Master", age: "58" },
  {id: "98", name: "Bill", occupation: "Doctor’s Assistant", age: "26" }
];

// 1. Remove the last element
people.pop();

// 2. Insert Barry at index 1
people.splice(1, 0, { id: "48", name: "Barry", occupation: "Runner", age: "25" });

// 3. Add Bilbo to the end
people.push({ id: "7", name: "Bilbo", occupation: "None", age: "111" });

console.log("After manipulations:", people);

//Calculating average age


let totalAge = 0;

for (let i = 0; i < people.length; i++) {
  totalAge += Number(people[i].age); // convert string to number
}

let averageAge = totalAge / people.length;

console.log("Average age:", averageAge);

