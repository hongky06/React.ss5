class student {
    public id : number;
    public age :number;
    public email : string;
    constructor(id : number , age : number , email : string) {
        this.id = id ; 
        this.age = age ;
        this.email = email;
    }

    log(){
        console.log(this.id);
        console.log(this.age);
        console.log(this.email);  
    }
}

let student1 :student[] =[
     new student (1,2001, "hello1"),
     new student (2,2002, "hello2"),
     new student (3,2003, "hello3"),
]

student1.forEach(function(a){
    console.log(a.id);
    console.log(a.age);
    console.log(a.email);
})