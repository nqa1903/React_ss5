class Student {
    constructor(id, age, email) {
        this.id = id;
        this.age = age;
        this.email = email;
    }
}
const students = [];
students.push(new Student(1, 20, "a@example.com"));
students.push(new Student(2, 21, "b@example.com"));
students.push(new Student(3, 22, "c@example.com"));
for (const student of students) {
    console.log(student.id, student.age, student.email);
}
