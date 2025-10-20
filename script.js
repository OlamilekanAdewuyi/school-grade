// 4.50 – 5.00	First Class Honours
// 3.50 – 4.49	Second Class (Upper Division)
// 2.40 – 3.49	Second Class (Lower Division)
// 1.50 – 2.39	Third Class Honours
// 1.00 – 1.49	Pass
// Below 1.00	Fail

const checkGrade = () => {
    if (gradeInput.value >= 4.5 && gradeInput.value <= 5.0) {
        console.log("First Class");
        showGrade.innerHTML = "First Class Honours";
    } else if (gradeInput.value >= 3.5 && gradeInput.value <= 4.49) {
        console.log("Second Class (Upper Division)");
        showGrade.innerHTML = "Second Class (Upper Division)";
    } else if (gradeInput.value >= 2.4 && gradeInput.value <= 3.49) {
        console.log("Second Class (Lower Division)");
        showGrade.innerHTML = "Second Class (Lower Division)";
    } else if (gradeInput.value >= 1.5 && gradeInput.value <= 2.49) {
        console.log("Third Class Honours");
        showGrade.innerHTML = "Third Class Honours";
    } else if (gradeInput.value >= 1.0 && gradeInput.value <= 1.49) {
        console.log("Pass");
        showGrade.innerHTML = "Pass";
    } else if (gradeInput.value >= 0.0 && gradeInput.value <= 1.0) {
        console.log("Fail");
        showGrade.innerHTML = "Fail";
    } else {
        showGrade.innerHTML = "Enter a Valid Grade";
    }
};
