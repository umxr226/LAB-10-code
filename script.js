// ==========================================
// Task 1: Connect JavaScript to HTML
// ==========================================

console.log("JavaScript is connected");

const statusParagraph = document.getElementById("status");
const changeButton = document.getElementById("changeButton");

changeButton.addEventListener("click", function() {
    statusParagraph.textContent = "Button clicked successfully";
});


// ==========================================
// Task 2: Variables and Operators
// ==========================================

console.log("TASK 2: Variables and Operators");

const studentName = "Sara";
let marks = 72;
const bonusMarks = 5;

console.log("Student Name:", studentName);
console.log("Original Marks:", marks);

marks = marks + bonusMarks;

console.log("Updated Marks:", marks);

console.log("Data Type of studentName:", typeof studentName);
console.log("Data Type of marks:", typeof marks);

console.log("Marks are 50 or above:", marks >= 50);


// ==========================================
// Task 3: Grade Checker Using Conditions
// ==========================================

console.log("TASK 3: Grade Checker");

function checkGrade(studentMarks) {

    if (studentMarks >= 80) {
        return "A";
    }
    else if (studentMarks >= 70) {
        return "B";
    }
    else if (studentMarks >= 60) {
        return "C";
    }
    else if (studentMarks >= 50) {
        return "D";
    }
    else {
        return "F";
    }

}

let testMarks = 85;
console.log("Marks:", testMarks, "Grade:", checkGrade(testMarks));

testMarks = 65;
console.log("Marks:", testMarks, "Grade:", checkGrade(testMarks));

testMarks = 40;
console.log("Marks:", testMarks, "Grade:", checkGrade(testMarks));


// ==========================================
// Task 4: Function for PASS or FAIL
// ==========================================

console.log("TASK 4: PASS or FAIL");

function checkResult(marks) {

    if (marks >= 50) {
        return "PASS";
    }
    else {
        return "FAIL";
    }

}

console.log("Result for 75:", checkResult(75));
console.log("Result for 35:", checkResult(35));


// ==========================================
// Task 5: Array and For Loop
// ==========================================

console.log("TASK 5: Array and For Loop");

const marksArray = [62, 75, 81, 49, 90];

console.log("First Value:", marksArray[0]);
console.log("Third Value:", marksArray[2]);

console.log("All Marks:");

for (let i = 0; i < marksArray.length; i++) {

    console.log(marksArray[i]);

}


// ==========================================
// Task 6: Student Information Object and JSON
// ==========================================

console.log("TASK 6: Student Information Object and JSON");

const student = {
    name: "Sara",
    rollNumber: 101,
    marks: 85
};

console.log("Student Name:", student.name);
console.log("Student Marks:", student.marks);

const studentJSON = JSON.stringify(student);

console.log("JSON Text:", studentJSON);

const convertedStudent = JSON.parse(studentJSON);

console.log("Roll Number:", convertedStudent.rollNumber);


// ==========================================
// Task 7: Simple Marks Calculator
// ==========================================

console.log("TASK 7: Simple Marks Calculator");

const firstMarks = document.getElementById("firstMarks");
const secondMarks = document.getElementById("secondMarks");
const addButton = document.getElementById("addButton");
const total = document.getElementById("total");

addButton.addEventListener("click", function() {

    const first = Number(firstMarks.value);
    const second = Number(secondMarks.value);

    const sum = first + second;

    total.textContent = "Total Marks: " + sum;

});