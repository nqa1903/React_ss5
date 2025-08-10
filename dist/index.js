class Person {
    constructor(value, age) {
        this.fullName = value;
        this.age = age;
        //việc sử dụng phương thức trong này tốn bộ nhớ
    }
    ;
    // hàm lấy thông tin
    getInfo() {
        return `${this.fullName} - ${this.age}`;
    }
    // hàm cập nhật thông tin
    setName(new_name, new_age) {
        this.fullName = new_name;
        this.age = new_age;
    }
    getAge() {
        return `${this.age} tuổi`;
    }
    setAge(new_age) {
        this.age = new_age;
    }
}
let sv1 = new Person("Anh", 20); // sv1 được gọi là instance của lớp Person
sv1.setAge(22);
class Animal {
    constructor(name_value, color_value) {
        this.name = name_value;
        this.color = color_value;
    }
    sound() {
        console.log(`con ${this.name} kêu : `);
    }
}
class Dog extends Animal {
    constructor(name, color) {
        super(name, color);
        this.name = name;
        this.color = color;
    }
    sound() {
        console.log(`con ${this.name} sủa : woff `);
    }
    getInfo() {
        return `thông tin ${this.name} có lông màu ${this.color}`;
    }
}
let dog1 = new Dog("chó", "vàng");
console.log(dog1.sound());
console.log(dog1.getInfo());
