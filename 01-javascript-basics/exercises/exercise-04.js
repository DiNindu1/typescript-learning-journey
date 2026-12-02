const eligibleAge = 18;
let isRegistered = true;
let eligibleStudent = true;

let age = 20;
isRegistered = true;

if (isRegistered && age>=eligibleAge){
    eligibleStudent = true;
}else{
    eligibleStudent = false;
}

console.log("Student Eligible for the Event: ", eligibleStudent);