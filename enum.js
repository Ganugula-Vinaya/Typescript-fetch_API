var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
//Step 1: Declaring a Enum which will work as a type with fix value
var Direction;
(function (Direction) {
    Direction[Direction["Up"] = 0] = "Up";
    Direction[Direction["Down"] = 1] = "Down";
    Direction[Direction["Left"] = 2] = "Left";
    Direction[Direction["Right"] = 3] = "Right"; //3
})(Direction || (Direction = {}));
//Step 2: using Enum in a function
function move(direction) {
    console.log(`Moving: ${Direction[direction]}`);
    //here in above line Direction[direction] this is a reverse mapping
    //Direction[2] --> "left"
}
move(Direction.Left); //output: Moving: Left
let randomValue;
//any diables all type checking
//ex we can use it we are not sure about the type, during migration or dynamic JSON handling
randomValue = "Hello";
console.log(randomValue);
randomValue = 30;
randomValue = { key: "value" };
//Tuple implementation
let user;
user = ["vinaya", 25];
console.log(`Name: ${user[0]}, Age: ${user[1]}`);
console.log(user);
// enum
var Department;
(function (Department) {
    Department["Science"] = "Science";
    Department["Commerce"] = "Commerce";
    Department["Arts"] = "Arts";
})(Department || (Department = {}));
//decorator
function LogCreation(constructor) {
    console.log(`Student class created:${constructor.name} `);
}
//class & tuple
let Student = class Student {
    constructor() {
        this.studentMap = new Map();
        console.log("Student System Initilized");
    }
    addStudent(student) {
        const { id, name, age, department } = student;
        this.studentMap.set(id, [name, age, department]);
    }
    //itertor 
    printAllSudents() {
        for (const [id, [name, age, dept]] of this.studentMap.entries()) {
            console.log(`ID: ${id}, Name: ${name}, Age: ${age}, Dept: ${dept}`);
        }
    }
};
Student = __decorate([
    LogCreation
], Student);
const s = new Student();
s.addStudent({ id: 1, name: "Raj", age: 20, department: Department.Science });
s.printAllSudents();
