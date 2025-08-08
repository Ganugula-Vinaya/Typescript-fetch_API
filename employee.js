var Employee = /** @class */ (function () {
    function Employee(id, name) {
        this.id = id;
        this.name = name;
    }
    Employee.prototype.display = function () {
        console.log("ID: ".concat(this.id, ", Name: ").concat(this.name));
    };
    return Employee;
}());
//create object
var emp1 = new Employee(1, "vinaya");
emp1.display();
