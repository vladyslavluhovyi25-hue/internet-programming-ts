const studentName: string = "Максим";
const studentAge: number = 21;
const isEnrolled: boolean = true;
const grades: number[] = [80, 75, 100, 81, 95];

function calculateAverage(marks: number[]): number {
    const sum = marks.reduce((acc, curr) => acc + curr, 0);
    return sum / marks.length;
}

const averageGrade = calculateAverage(grades);

console.log(`Студент: ${studentName}, Вік: ${studentAge}`);
console.log(`Активний студент: ${isEnrolled}`);
console.log(`Середній бал: ${averageGrade.toFixed(2)}`);