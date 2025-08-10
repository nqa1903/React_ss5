class Employee {
    constructor(name, company, phone) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    printInfo() {
        console.log(this.name, this.company, this.phone);
    }
}
const emp = new Employee("Nguyen Van A", "ABC Corp", "0123456789");
emp.printInfo();
