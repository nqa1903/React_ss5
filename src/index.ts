class Person{
    // nơi khai báo thuộc tính
    fullName : string;
    private age:number;
    constructor(value:string , age:number){
        this.fullName = value;
        this.age = age;
        //việc sử dụng phương thức trong này tốn bộ nhớ
    };
    // hàm lấy thông tin
    getInfo():string{
        return `${this.fullName} - ${this.age}`;
    }
    // hàm cập nhật thông tin
    setName(new_name:string , new_age:number):void{
        this.fullName = new_name;
        this.age = new_age;
    }
    getAge():string{
        return `${this.age} tuổi`;
    }
    setAge(new_age:number):void{
        this.age = new_age;
    }
    // nơi khai báo các phương thức của đối tượng
}
let sv1 = new Person("Anh" , 20) // sv1 được gọi là instance của lớp Person
sv1.setAge(22);

class Animal{
    name: string;
    protected color:string;
    constructor(name_value:string,color_value:string){
        this.name = name_value;
        this.color = color_value;
    }
    sound():void{
        console.log(`con ${this.name} kêu : `);
    }
}
class Dog extends Animal{
    name:string;
    clolor:string;
    constructor(name:string , color:string){
        super (name,color);
        this.name = name;
        this.color = color;
    }
    sound():void{
        console.log(`con ${this.name} sủa : woff `);
    }
    getInfo():string{
        return `thông tin ${this.name} có lông màu ${this.color}`
    }
}
let dog1 = new Dog("chó" , "vàng");
console.log(dog1.sound());
console.log(dog1.getInfo());
