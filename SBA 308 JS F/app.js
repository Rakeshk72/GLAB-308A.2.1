// COURSE INFORMATION OBJECT

const CourseInfo = {
    id: 451,
    name: "JavaScript Fundamentals"
};

// ASSIGNMENT GROUP OBJECT


const AssignmentGroup = {
    id: 1,
    name: "JavaScript Assignments",
    course_id: 451,
    group_weight: 25,

    assignments: [

        {
            id: 1,
            name: "Variables",
            due_at: "2025-01-10",
            points_possible: 50
        },

        {
            id: 2,
            name: "Loops",
            due_at: "2025-01-15",
            points_possible: 100
        },

        {
            id: 3,
            name: "Functions",
            due_at: "2030-01-20", // future assignment
            points_possible: 100
        }

    ]
};



// LEARNER SUBMISSIONS ARRAY


const LearnerSubmissions = [

    {
        learner_id: 101,
        assignment_id: 1,

        submission: {
            submitted_at: "2025-01-09",
            score: 45
        }
    },

    {
        learner_id: 101,
        assignment_id: 2,

        submission: {
            submitted_at: "2025-01-16", // late submission
            score: 90
        }
    },

    {
        learner_id: 102,
        assignment_id: 1,

        submission: {
            submitted_at: "2025-01-08",
            score: 50
        }
    },

    {
        learner_id: 102,
        assignment_id: 2,

        submission: {
            submitted_at: "2025-01-14",
            score: 80
        }
    }

];




// HELPER FUNCTION
// FIND ASSIGNMENT BY ID


function findAssignmentById(id) {

    // loop through assignments
    for (let assignment of AssignmentGroup.assignments) {

        // check matching id
        if (assignment.id === id) {
            return assignment;
        }
    }

    return null;
}




// MAIN FUNCTION


function getLearnerData(course, assignmentGroup, submissions) {

    try {

        
        // VALIDATION
        

        // check if assignment group belongs to course
        if (course.id !== assignmentGroup.course_id) {
            throw new Error("Assignment Group does not belong to this course.");
        }


        // CREATE EMPTY RESULT ARRAY
        

        const results = [];


        // GET CURRENT DATE
        

        const currentDate = new Date();


        // LOOP THROUGH SUBMISSIONS
        

        for (let submissionData of submissions) {

            // get learner id
            const learnerId = submissionData.learner_id;

            // find assignment info
            const assignment = findAssignmentById(
                submissionData.assignment_id
            );


            // SKIP IF ASSSIGNMENT NOT FOUND
    

            if (!assignment) {
                continue;
            }

            // SKIP FUTURE ASSIGNMENTS
            
            const dueDate = new Date(assignment.due_at);

            if (dueDate > currentDate) {
                continue;
            }

            // ERROR CHECKING
            

            if (assignment.points_possible === 0) {
                console.log("Cannot divide by zero.");
                continue;
            }

            // check score type
            if (typeof submissionData.submission.score !== "number") {
                console.log("Score must be a number.");
                continue;
            }

            
            // GET SCORE
            

            let score = submissionData.submission.score;


           // LATE SUBMISSION PENALTY
            

            const submittedDate = new Date(
                submissionData.submission.submitted_at
            );

            // if submitted late
            if (submittedDate > dueDate) {

                // deduct 10% of total points
                score = score - (assignment.points_possible * 0.10);
            }



            
            // FIND EXISTING LEARNER
            

            let learnerObject = results.find(
                learner => learner.id === learnerId
            );


            // CREATE NEW LEARNER OBJECT
            

            if (!learnerObject) {

                learnerObject = {
                    id: learnerId,
                    avg: 0,
                    totalScore: 0,
                    totalPoints: 0
                };

                results.push(learnerObject);
            }

            // CALCULATE PERCENTAGE
            

            const percentage = score / assignment.points_possible;


       // SAVE ASSIGNMENT PERCENTAGE
            

            learnerObject[assignment.id] = Number(
                percentage.toFixed(2)
            );

        // UPDATE TOTALS
            

            learnerObject.totalScore += score;

            learnerObject.totalPoints += assignment.points_possible;
        }

        // CALCULATE AVERAGES
        

        for (let learner of results) {

            learner.avg = Number(
                (
                    learner.totalScore / learner.totalPoints
                ).toFixed(2)
            );

            // REMOVE EXTRA PROPERTIES
            

            delete learner.totalScore;
            delete learner.totalPoints;
        }

// return final result
        return results;

    }

 // CATCH ERRORS

    catch (error) {

        console.log("ERROR:", error.message);
    }
}


// CALL FUNCTION


const result = getLearnerData(
    CourseInfo,
    AssignmentGroup,
    LearnerSubmissions
);


// DISPLAY RESULT


console.log("FINAL RESULT:");

console.log(result);