// Student marks processing

const marks = [75, 82, 65, 90, 48];

let total = 0;
let passCount = 0;

for (let i = 0; i < marks.length; i++){

    if (marks[i] < 0 || marks[i] > 100){
        console.log("Invalid marks: ", marks[i]);
        continue;
    }

    total += marks[i];

    if (marks[i] >= 50){
        passCount++;
    }
}

const average = total / marks.length;

console.log("Total Marks: ", total);
console.log("Average: ", average);
console.log("Passed Students: ", passCount);