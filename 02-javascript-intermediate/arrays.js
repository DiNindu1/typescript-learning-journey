// Student Management System

const students = ["Dinindu", "John", "David"];

// Display initial students
console.log("Initial Students: ");

for (const student of students) {
    console.log(student);
}

// Add a student
students.push("Sarah");

// Update a student
students[1] = "Michael";

// Remove the last student
students.pop();

// Display updated students
console.log("\nUpdated Students: ");

for (let i = 0; i < students.length; i++) {
    console.log(`${i+1}. ${students[i]}`);

}

//Display total number of students
console.log("Total Students:", students.length);