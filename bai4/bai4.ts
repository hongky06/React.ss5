class Vehicle  {
    public name :string ;
    protected year : number;
    private company :string ;
    public readonly id : number ; 
    constructor(id : number , name : string , year : number , company : string) {
        this.id = id;
        this.name = name;
        this.year = year;
        this.company = company;
    }

        public printInfo(): void {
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
console.log(v1.name);   //  OK (public)
console.log(v1.id);     //  OK (readonly)
// v1.id = 5;           //  Lỗi: Cannot assign to 'id' because it is a read-only property
// console.log(v1.year); //  Lỗi: 'year' is protected
// console.log(v1.company); //  Lỗi: 'company' is private