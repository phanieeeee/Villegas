
const students = [
  { name: "Ruz", age: 21, course: "IT", score: 80 },
  { name: "Mika", age: 22, course: "CS", score: 85 },
  { name: "Liam", age: 20, course: "IS", score: 90 },
];

const extraNames = ["Kaye", "Drew", "Chloe"];

const studentInfo = { id: 1, section: "BSIT-3A" };
const extraInfo = { semester: "1st", schoolYear: "2025-2026" };

const updatedScores = students.map(student => student.score + 10);
console.log("Updated Scores:", "[" + updatedScores.join(', ') + "]");

const { name, age, course } = students[0];
console.log("Student Info:");
console.log("Name:", name);
console.log("Age:", age);
console.log("Course:", course);

const combinedNames = [...students.map(student => student.name), ...extraNames];
console.log("Combined Names:", "[" + combinedNames.map(n => "'" + n + "'").join(', ') + "]");

// Spreading: Merge two objects into one
const mergedObject = { ...studentInfo, ...extraInfo };
console.log("Merged Object:", mergedObject);
