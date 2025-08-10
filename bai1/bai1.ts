class Vehicle {
    public name : string;
    public  year : number ;
    public company:string ;

    // ham khooi tao
    constructor (name:string , year : number , company : string ){
        this.name = name;
        this.year = year;
        this.company = company;
    }

    hienthi():void {
        console.log(this.name);
        console.log(this.year);
        console.log(this.company);
    }

}

const Vehicle1 = new Vehicle ("hongky" , 2006 , "haha")

Vehicle1.hienthi()