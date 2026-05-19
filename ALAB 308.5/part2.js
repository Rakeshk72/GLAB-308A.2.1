// Part 2: Thinking Methodically

// Array of people objects

const people = [
  {
    id: "42",
    name: "Bruce",
    occupation: "Knight",
    age: "41"
  },
  {
    id: "48",
    name: "Barry",
    occupation: "Runner",
    age: "25"
  },
  {
    id: "57",
    name: "Bob",
    occupation: "Fry Cook",
    age: "19"
  },
  {
    id: "63",
    name: "Blaine",
    occupation: "Quiz Master",
    age: "58"
  },
  {
    id: "7",
    name: "Bilbo",
    occupation: "None",
    age: "111"
  }
];

// Sort the array by age


const sortedByAge = people.sort(function(a, b) {

  return Number(a.age) - Number(b.age);

});

console.log("Sorted By Age:");
console.log(sortedByAge);



// Filter people age 50 or younger


const youngerPeople = people.filter(function(person) {

  return Number(person.age) <= 50;

});

console.log("People Age 50 or Younger:");
console.log(youngerPeople);



// Change occupation to job
// Increase age by 1


const updatedPeople = people.map(function(person) {

  return {
    id: person.id,
    name: person.name,
    job: person.occupation,
    age: Number(person.age) + 1
  };

});

console.log("Updated People:");
console.log(updatedPeople);

// Find total age using reduce


const totalAge = people.reduce(function(total, person) {

return total + Number(person.age);

}, 0);

console.log("Total Age:", totalAge);



// Find average age


const averageAge = totalAge / people.length;
console.log("Average Age:", averageAge);