const promise1= Promise.resolve("apple");
const promise2= Promise.reject("banana");
const promise3= Promise.resolve("chiku");

Promise.all([promise1,promise2,promise3])
.then((result)=>{
    console.log(result)
})
.catch((error)=>{
    console.log(error)
})