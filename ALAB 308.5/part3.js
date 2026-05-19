// Part 3: Thinking Critically

// Function 1
// Increment age directly in original object


function incrementAge(person) {

  // If age does not exist, create it
  if (!person.age) {
    person.age = 0;
  }

  // Increase age by 1
  person.age++;

  // Add current date and time
  person.updated_at = new Date();

  return person;
}


// Test Function 1
const person1 = {
  name: "Rakesh",
  age: 30
};

console.log("Original Object Updated:");
console.log(incrementAge(person1));

// Function 2
// Create a copy and increment age


function incrementAgeCopy(person) {

  // Create a copy of the object
  const copiedPerson = { ...person };

  // If age does not exist, create it
  if (!copiedPerson.age) {
    copiedPerson.age = 0;
  }

  // Increase copied age by 1
  copiedPerson.age++;

  // Add updated date and time
  copiedPerson.updated_at = new Date();

  return copiedPerson;
}

// Test Function 2
const person2 = {
  name: "Bunny",
  age: 25
};

const copiedResult = incrementAgeCopy(person2);

console.log("Copied Object Updated:");
console.log(copiedResult);


// Check original object remains unchanged


console.log("Original Object After Copy Function:");
console.log(person2);