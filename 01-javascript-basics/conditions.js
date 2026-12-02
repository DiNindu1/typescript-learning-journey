// University admission eligiblility

const age = 21;
const marks = 74;
const hasRequiredDocuments = true;

let admissionStatus;

if (age < 18){
    admissionStatus = "Not eligible: Age requirement not met.";

}else if (!hasRequiredDocuments){
    admissionStatus = "Not eligible: Documents missing.";

}else if (marks >= 75){
    admissionStatus = "Admission approved - Exellent performance.";

}else if (marks >= 50){
    admissionStatus = "Admission approved - Standard performance.";

}else {
    admissionStatus = "Admission rejected - Insufficient marks.";

}

console.log(admissionStatus)