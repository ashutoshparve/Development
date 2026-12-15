// **Requirements:**

// 1. Create two employee objects with `name`, `basicSalary`, and `bonus`.
// 2. Create a function named `calculateSalary()` that calculates and displays the total salary using `this`.
// 3. Use `call()` to execute the function for the first employee.
// 4. Use `apply()` to execute the function for the second employee.
// 5. Create a new function using `bind()` for the first employee.
// 6. Execute the bound function separately.

const employee1 = {
    name: "Rahul",
    basicSalary: 30000,
    bonus: 5000
};

const employee2 = {
    name: "Priya",
    basicSalary: 40000,
    bonus: 8000
};

// Create calculateSalary() here

calculateSalary=function(city){
    let total_salary= this.basicSalary+this.bonus;
    console.log(this.name)
    console.log(total_salary);
    console.log(this.bonus)
    console.log(city)
    

}

// Use call()
calculateSalary.call(employee1);
calculateSalary.call(employee2)


// Use apply()
calculateSalary.apply(employee2,["pune"])


// Use bind() and execute the returned function

let newFunction= calculateSalary.bind(employee1,'PUNE')
newFunction();