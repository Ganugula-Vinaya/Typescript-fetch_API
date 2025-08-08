class Employee{
    id: number;
    name: string;

    constructor(id: number, name: string){
        this.id = id;
        this.name = name;
    }

    display(): void{
        console.log(`ID: ${this.id}, Name: ${this.name}`);
    }
}

//create object
const emp1 = new Employee(1, "vinaya");
emp1.display();