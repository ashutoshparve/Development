let updatedUser = {
    name: "Rahul Singh",
    email: "rahulsingh@example.com"
};

fetch("https://jsonplaceholder.typicode.com/users/1", {

    method: "PUT",

    headers: {
        "Content-Type": "application/json"
    },

    body: JSON.stringify(updatedUser)

})

.then((response) => {
     
    console.log(response.status)
    if (!response.ok) {
        throw new Error("Unable to update user");
       
    }
    

    return response.json();

})

.then((data) => {

    console.log("Updated User:", data);

})

.catch((error) => {

    console.log(error.message);

});