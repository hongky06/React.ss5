class Employee {
    public name: string;
    protected company: string;
    private phone: number;
    constructor(name: string, company: string, phone: number) {
        this.name = name
        this.company = company
        this.phone = phone
    }
    public printInfo(): void {
        console.log(`Tên nhân viên: ${this.name}`);
        console.log(`Công ty: ${this.company}`);
        console.log(`Số điện thoại: ${this.phone}`);
    }
}

const emp = new Employee("Nguyễn Văn A", "FPT Software", 901234567);

emp.printInfo();
console.log(emp.name);     //  OK (public)
// console.log(emp.company); //  Lỗi: 'company' is protected
// console.log(emp.phone);   //  Lỗi: 'phone' is private