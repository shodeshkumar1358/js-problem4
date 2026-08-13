// const studentIntroduction = (student) => {
//   if (
//     typeof student !== "object" ||
//     student === null ||
//     !student.name ||
//     !student.age ||
//     !student.course || ) {
//     return "Invalid";
//   }

//   const { name, age, course } = student;
//   return ` My name is ${name}. I am ${age} years old. I am learning ${course}.`;
// };
// console.log(studentIntroduction(null));

const studentIntroduction = (student) => {
  if (
    typeof student !== "object" ||
    student === null ||
    !student.name ||
    !student.age ||
    !student.course
  ) {
    return "Invalid";
  }

  const { name, age, course } = student;

  return `My name is ${name}. I am ${age} years old. I am learning ${course}.`;
};

console.log(studentIntroduction({ course: "JavaScript", name: "Rafi" , age:52}));
