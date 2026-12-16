class Student {
    constructor(name, rollno, marks){
        this.name=name;
        this.rollno=rollno;
        this.marks=marks;
    }

    displayDetails(){
        console.log(this.name," ",this.rollno," ",this.marks)
    }

    getResult(){
        for(let m of this.marks){
           if(m < 40) return "fail" ;
        } return "pass"
    }
}

let s1= new Student ("kris",21,[100,20]);
let s2= new Student ("Bheem" , 22, [45,53,55,76])


// first student object
s1.displayDetails()
console.log(s1.getResult());

// 2nd student object
s2.displayDetails()
console.log(s2.getResult());

//checking prototyping
console.log(s1.displayDetails == s2.displayDetails);