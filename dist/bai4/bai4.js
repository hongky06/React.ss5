class Vehicle {
    constructor(id, name, year, company) {
        this.id = id;
        this.name = name;
        this.year = year;
        this.company = company;
    }
    printInfo() {
        console.log(`ID: ${this.id}`);
        console.log(`Tên xe: ${this.name}`);
        console.log(`Năm sản xuất: ${this.year}`);
        console.log(`Hãng xe: ${this.company}`);
    }
}
const v1 = new Vehicle(1, "Civic", 2020, "Honda");
// Gọi phương thức in thông tin
v1.printInfo();
// Thử truy cập trực tiếp
console.log(v1.name); //  OK (public)
console.log(v1.id); //  OK (readonly)
export {};
// v1.id = 5;           //  Lỗi: Cannot assign to 'id' because it is a read-only property
// console.log(v1.year); //  Lỗi: 'year' is protected
// console.log(v1.company); //  Lỗi: 'company' is private
//# sourceMappingURL=bai4.js.map