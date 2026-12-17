class Vehicle{
    constructor( brand, model, manufacturing_year){
        this.model=model;
        this.brand=brand;
        this.manufacturing_year=manufacturing_year;
    }

    displayDetails(){
        return `Brand Name: ${this.brand} ,Brand model: ${this.model} , Manufacturing_year: ${this.manufacturing_year}`
    }
}

class Car extends Vehicle{
    constructor( brand, model, manufacturing_year,number_of_doors){
        super( brand, model, manufacturing_year);
        this.number_of_doors=number_of_doors;
        

    }
}
class Bike extends Vehicle{
    constructor( brand, model, manufacturing_year,enginecapacity){
        super( brand, model, manufacturing_year);
        this.enginecapacity=enginecapacity;
    }
}

let c1= new Car("BMW", "M4", 2025, 2)
let b1= new Bike("JAWA", "BOBBER 42", 2026, "300 CC")

console.log(b1.displayDetails())
console.log(c1.displayDetails())
