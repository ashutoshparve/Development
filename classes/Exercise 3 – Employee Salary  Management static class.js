class Employee{
    constructor(name,employeeID,salary){
        this.name=name;
        this.employeeID=employeeID;
        this.salary=salary;
    }


    displayDetails(){
        return `name: ${this.name}, employeeID:${this.employeeID}, salary: ${this.salary}`
    }



    static calculateAverageSalary(employees){
        let totalSalary=0;
        for(let emp of employees){
            totalSalary+=emp.salary;
        }
        return totalSalary/employees.length;
    }



    static compareSalary(employee1, employee2){

        if(employee1.salary>employee2.salary){
            return`${employee1.name} earns more than ${employee2.name}`
        }else if (employee2.salary>employee1.salary){
             return`${employee2.name} earns more than ${employee1.name}`

        }else{
            return "Both earns equal ";
        }

    }
 

}

let emp1 = new Employee("Rahul", 101, 30000);
let emp2 = new Employee("Amit", 102, 40000);
let emp3 = new Employee("Priya", 103, 50000);
let emp4 = new Employee("Sneha", 104, 60000);

// Storing employees in an array
let employees = [emp1, emp2, emp3, emp4];



console.log(emp1.displayDetails())

console.log(Employee.calculateAverageSalary(employees))

console.log(Employee.compareSalary(emp1, emp2))

