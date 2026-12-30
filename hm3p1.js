
// Calculate the student's final grade

function process() {

    const homework = document.getElementById("homework").value;
    const midterm = document.getElementById("midterm").value;
    const finalExam = document.getElementById("final_exam").value;
    const participation = document.getElementById("participation").value;
    const result = document.getElementById("result");

    // Validate all scores

    const scores = [
        homework,
        midterm,
        finalExam,
        participation
    ];

    const invalid = scores.some(score =>
        score.trim() === "" ||
        !Number.isInteger(Number(score)) ||
        Number(score) < 0 ||
        Number(score) > 100
    );

    if (invalid) {
        result.value = "Please enter whole numbers between 0 and 100.";
        return;
    }

    // Calculate weighted grade

    const classGrade = Math.floor(
        (Number(homework) * 50 +
        Number(midterm) * 20 +
        Number(finalExam) * 20 +
        Number(participation) * 10) / 100
    );

    let letterGrade;
    let message = "";

    // Determine letter grade

    if (classGrade >= 90) {
        letterGrade = "A";
    } else if (classGrade >= 80) {
        letterGrade = "B";
    } else if (classGrade >= 70) {
        letterGrade = "C";
    } else if (classGrade >= 60) {
        letterGrade = "D";
        message = "Student must retake the course.";
    } else {
        letterGrade = "F";
        message = "Student must retake the course.";
    }

    // Display results

    result.value = `Class Score: ${classGrade}%\nGrade: ${letterGrade}`;

    if (message) {
        result.value += `\n${message}`;
    }
}
