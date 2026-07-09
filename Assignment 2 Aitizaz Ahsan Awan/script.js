const students = [
  { name: "Ali Hassan", marks: 78, fee: 15000, paid: true },
  { name: "Sara Khan", marks: 32, fee: 12000, paid: false },
  { name: "Omar Raza", marks: 91, fee: 15000, paid: true },
  { name: "Hina Baig", marks: 45, fee: 10000, paid: false },
  { name: "Usman Tariq", marks: 55, fee: 12000, paid: true },
  { name: "Zara Malik", marks: 20, fee: 10000, paid: false },
  { name: "Bilal Ahmed", marks: 88, fee: 15000, paid: true },
];
students.forEach((s) => {
  console.log(s.name + "--" + s.marks);
});

const newstudents = students.map((s) => {
  return s.name;
});
console.log(newstudents);

const passedAndFailedStudents = students.map((s) => {
  return { name: s.name, status: s.marks >= 40 ? "Passed" : "Failed" };
});
console.log(passedAndFailedStudents);

const passedStudents = students.filter((s) => {
  return s.marks >= 40;
});
console.log(passedStudents);

const UnpaidStudents = students
  .filter((s) => {
    return s.paid === false;
  })
  .map((s) => {
    return s.name;
  });
console.log(UnpaidStudents);

const TotalPaidFee = students
  .filter((s) => s.paid === true)
  .reduce((total, s) => {
    return total + s.fee;
  }, 0);
console.log("Total Paid Fee: " + TotalPaidFee);

const highestMarksStudent = students.reduce((highiest, s) => {
  return s.marks > highiest.marks ? s : highiest;
}, students[0]);
console.log("Highest Marks Student: " + highestMarksStudent.marks);

const passedAndPaidStudnts = students
  .filter((s) => {
    return s.marks >= 40 && s.paid === true;
  })
  .map((s) => {
    return s.name;
  });
console.log(passedAndPaidStudnts);

const TotalMarksOfPassedStudents = passedStudents.reduce((total, s) => {
  return total + s.marks;
}, 0);

const averageMarksOfPassedStudents =
  TotalMarksOfPassedStudents / passedStudents.length;
console.log(
  "Average Marks of Passed Students: " +
    averageMarksOfPassedStudents.toFixed(2),
);

const studentWithHighiestMarks = students.reduce((highiest, s) => {
  return s.marks > highiest.marks ? s : highiest;
}, students[0]);
console.log(studentWithHighiestMarks);
