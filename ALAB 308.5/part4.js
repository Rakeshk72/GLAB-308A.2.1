// Part 4: Thinking Practically

// Array of student scores
const studentScores = [85, 92, 78, 96, 88];

// Function to calculate total score


function calculateTotal(scores) {

  let total = 0;

  for (let i = 0; i < scores.length; i++) {
    total = total + scores[i];
  }

  return total;
}

// Function to calculate average score


function calculateAverage(scores) {

  let total = calculateTotal(scores);

  let average = total / scores.length;

  return average;
}


// Function to find highest score


function findHighestScore(scores) {

  let highest = scores[0];

  for (let i = 0; i < scores.length; i++) {

    if (scores[i] > highest) {
      highest = scores[i];
    }

  }

  return highest;
}


// Display Results


console.log("Student Scores:", studentScores);

console.log("Total Score:", calculateTotal(studentScores));

console.log("Average Score:", calculateAverage(studentScores));

console.log("Highest Score:", findHighestScore(studentScores));