let marks = 15;
let grade;


if (marks<0 || marks>100){
    console.log("Invalid makrs");
}else{
    if (marks>=75){
        grade = "A";
    }else if (marks>=65 && marks<75){
        grade = "B";
    }else if (marks>=50 && marks<65){
        grade = "C";
    }else {
        grade = "Fail"
    }
    
    console.log("Marks: ",marks);
    console.log("Grade: ", grade);
}

