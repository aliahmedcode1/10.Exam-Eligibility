var attendence = prompt("Enter your attendance percentage");


if (attendence >= 75) {
    console.log("You are eligible to sit in the exam");

}else if (attendence >= 60 || attendence == 74) {
    console.log("Warning: Attend more classes to be eligible for exam");
    
}else if (attendence < 60) {
    console.log("You are not eligible to sit in the exam");

}else {
    console.log("Invalid input");
}