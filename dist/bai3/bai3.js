class Employee {
    constructor(name, company, phone) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    printInfo() {
        console.log(`Tên nhân viên: ${this.name}`);
        console.log(`Công ty: ${this.company}`);
        console.log(`Số điện thoại: ${this.phone}`);
    }
}
const emp = new Employee("Nguyễn Văn A", "FPT Software", 901234567);
emp.printInfo();
console.log(emp.name); //  OK (public)
export {};
// console.log(emp.company); //  Lỗi: 'company' is protected
// console.log(emp.phone);   //  Lỗi: 'phone' is private
//# sourceMappingURL=bai3.js.map