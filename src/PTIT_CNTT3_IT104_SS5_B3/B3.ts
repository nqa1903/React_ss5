class Employee {
    public name: string;
    protected company: string;
    private phone: string;

    constructor(name: string, company: string, phone: string) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }

    printInfo(): void {
        console.log(this.name, this.company, this.phone);
    }
}

const emp = new Employee("Nguyen Van A", "ABC Corp", "0123456789");
emp.printInfo();
