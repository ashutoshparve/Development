fetch("https://jsonplaceholder.typicode.com/users/1", {
    method: "DELETE"
})
.then((response)=>{
    if(!response.ok){
        throw new Error("Unable to delete the record !")
    }
    console.log("successfully deleted the response")

})
.catch((error)=>{
    console.log("Error:", error)
})