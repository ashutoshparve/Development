
async function getUsers(){


try {
    const response=await fetch("https://jsonplaceholder.typicode.com/users/1");

    if(! response.ok){
        throw new Error("user not found..")
    }

    const users= await response.json();

    return users;
}

catch(error){
    console.log("error found ",error.message);
    return null;
}
}

console.log(await getUsers())

