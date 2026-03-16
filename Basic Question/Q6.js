// Create Employee class with calculateSalary().

// Override in:

// FullTimeEmployee

// PartTimeEmployee.

class Employee{
    calculateSalary(){
        console.log("Employee Salary is Calculated")
    }
}
class FullTimeEmployee  extends Employee{
     calculateSalary(){
        console.log("FullTimeEmployee Salary is Calculated")
    }
}

class PartTimeEmployee  extends Employee{
     calculateSalary(){
        console.log("PartTimeEmployee Salary is Calculated")
    }
}

let partTimeEmployee= new PartTimeEmployee()
partTimeEmployee.calculateSalary()