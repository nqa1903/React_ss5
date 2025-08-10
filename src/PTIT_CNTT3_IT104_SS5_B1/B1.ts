class Vehicle1 {
    name: string;
    year: number;
    company: string;

    constructor(name: string, year: number, company: string) {
        this.name = name;
        this.year = year;
        this.company = company;
    }
}

const vehicle1 = new Vehicle1("Civic", 2020, "Honda");
const vehicle2 = new Vehicle1("Camry", 2022, "Toyota");

console.log(vehicle1.name, vehicle1.year, vehicle1.company);
console.log(vehicle2.name, vehicle2.year, vehicle2.company);
