// Student result processing

function calculateAverage(mark1, mark2, mark3) {
    const total = mark1 + mark2 + mark3;
    return total / 3;

}

function determineGrade(average) {
    if (average >= 75) {
        return "A";
    } else if (average >= 65) {
        return "B";
    } else if (average >= 50) {
        return "C";
    } else {
        return "Fail";
    }

}

function displayResult(studentName, average, grade) {
    console.log("Student: ", studentName);
    console.log("Average: ", average.toFixed(2));
    console.log("Grade: ", grade);

}

// Student information
const studentName = "Dinindu";

const average = calculateAverage(80, 75, 90);
const grade = determineGrade(average);

displayResult(studentName, average, grade);