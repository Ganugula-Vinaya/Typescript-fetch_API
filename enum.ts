//Step 1: Declaring a Enum which will work as a type with fix value
enum Direction{
    Up, //0
    Down, //1
    Left, //2
    Right //3
}

//Step 2: using Enum in a function
function move(direction: Direction){
    console.log(`Moving: ${Direction[direction]}`);
    //here in above line Direction[direction] this is a reverse mapping
    //Direction[2] --> "left"
}
move(Direction.Left)//output: Moving: Left

let randomValue: any;
//any diables all type checking
//ex we can use it we are not sure about the type, during migration or dynamic JSON handling

randomValue = "Hello";
console.log(randomValue);

randomValue = 30;

randomValue = {key:"value"};

//Tuple implementation
let user: [string, number];
user = ["vinaya",25];
console.log(`Name: ${user[0]}, Age: ${user[1]}`);
console.log(user);

// enum
enum Department {
  Science = "Science",
  Commerce = "Commerce",
  Arts = "Arts"
}
//Interface 
interface StudentDetails {
    id: number;
    name:string;
    age:number;
    department: Department;//referring as enum 
}
//decorator
function LogCreation(constructor: Function) {
    console.log(`Student class created:${constructor.name} `);
}
//class & tuple
@LogCreation
class Student{
    private studentMap:Map<number,[string,number,Department]> = new Map();
    constructor() {
        console.log("Student System Initilized");
    }
    addStudent(student : StudentDetails): void{
        const {id,name,age,department} = student;
        this.studentMap.set(id,[name,age,department]);
    }
//itertor 
     printAllSudents(): void {
    for (const [id,[name,age,dept]] of this.studentMap.entries ()) {
    console.log(`ID: ${id}, Name: ${name}, Age: ${age}, Dept: ${dept}`);
}
 }
 
}
const s = new  Student();
s.addStudent({id:1, name:"Raj",age:20,department:Department.Science});
s.printAllSudents();