
const students = [
    {
        id: 1,
        name: "Jack Bauer",
        age: 18,
        grades: [76, 84, 89]
    },
    {
        id: 2,
        name: "Emmanuel Clifford",
        age: 19,
        grades: [88, 79, 92]
    },
    {
        id: 3,
        name: "Jane Smith",
        age: 20,
        grades: [95, 93, 97]
    },
    {
        id: 4,
        name: "Emily Johnson",
        age: 18,
        grades: [78, 82, 80]
    },
    {
        id: 5,
        name: "Daniel Wilson",
        age: 21,
        grades: [95, 93, 97]
    }
];

console.log(students);


function calculateAverage(grades) {
    const sum = grades.reduce((total, grade) => + grade, 0);
    return Number((sum / grades.length).toFixed(2));
}

const studentsWithAverage = students.map(student => ({
    ...student,
    average: calculateAverage(student.grades)
}));

console.log(studentsWithAverage);



function getPassingStudent(students) {
    return students.filter(student => student.average >= 60);
}

const passingStudents = getPassingStudent(studentsWithAverage);

console.log(passingStudents);



function calculateClassAverage(students) {
    const totalAverage = students.reduce((sum, student) => sum + student.average, 0);
    return Number((totalAverage / students.length).toFixed(2));
}

const classAverage = calculateClassAverage(studentsWithAverage);
console.log(classAverage);

function findStudentById(students, id) {
    const student = students.find(student => student.id === id);
    return student 
}

const foundStudent = findStudentById(studentsWithAverage, 3);
console.log(foundStudent);
