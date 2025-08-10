class Vehicle {
    constructor(id, name, year, company) {
        this.id = id;
        this.name = name;
        this.year = year;
        this.company = company;
    }
    printInfo() {
        console.log(this.id, this.name, this.year, this.company);
    }
}
const vehicle = new Vehicle(1, "Civic", 2020, "Honda");
vehicle.printInfo();
