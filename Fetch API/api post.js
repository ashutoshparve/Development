let newuser={
    name: "ashutosh",
    age:23,
    city: "pune"
}
fetch("https://jsonplaceholder.typicode.com/users",{
    method:"POST",
    headers:{
        "Content-Type" : "application/json"
    },
    body:JSON.stringify(newuser)
})
.then((response)=>{
    if(! response.ok){
        throw new Error("UNABLE TO CREATE USER");
    }else{
        return response.json();
    }
})
.then((user)=>{
    console.log("user created successfully")
})
.catch((error)=>{
    console.log(error.message)
});
