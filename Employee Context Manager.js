const employee1 = {
    name: "Aman",
    department: "Frontend",
    salary: 35000
};

const employee2 = {
    name: "Riya",
    department: "Backend",
    salary: 45000
};

// Create displayDetails() here
displayDetails= function(){
    console.log(this.name);
    console.log(this.department);
    console.log(this.salary);
}

// Call the function for both employees using call()
displayDetails.call(employee1);
displayDetails.call(employee2);

//call function is used to call a function which is outside of the object and directly cant access the properties of object.