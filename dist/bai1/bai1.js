class Vehicle {
    // ham khooi tao
    constructor(name, year, company) {
        this.name = name;
        this.year = year;
        this.company = company;
    }
    hienthi() {
        console.log(this.name);
        console.log(this.year);
        console.log(this.company);
    }
}
const Vehicle1 = new Vehicle("hongky", 2006, "haha");
Vehicle1.hienthi();
export {};
//# sourceMappingURL=bai1.js.map