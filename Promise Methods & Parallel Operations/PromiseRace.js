const server1= fetch("https://server-a.example.com/data");
const server2= fetch("https://server-b.example.com/data");

Promise.race([server1,server2])
.then((response)=>
response.json())
.then((data)=>{
    console.log(data)
})
.catch((error)=>{
    console.log(error)
})