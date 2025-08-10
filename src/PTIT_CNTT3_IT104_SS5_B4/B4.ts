class Vehicle {
    public name: string;
    protected year: number;
    private company: string;
    readonly id: number;

    constructor(id: number, name: string, year: number, company: string) {
        this.id = id;
        this.name = name;
        this.year = year;
        this.company = company;
    }

    printInfo(): void {
        console.log(this.id, this.name, this.year, this.company);
    }
}

const vehicle = new Vehicle(1, "Civic", 2020, "Honda");
vehicle.printInfo();
