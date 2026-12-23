// let promise= new Promise((resolve, reject)=>{
//     let flag=true;
//     if(flag){
//         resolve("success !")
//     }else{
//         reject("reject !!")
//     }
// })
// console.log(promise);

function authentication (username, password){
    return new Promise((resolve, reject)=>{
        if(username="ashutosh" && password==1234){
            resolve("sucess")
        }else{
            reject("username or password invalid")

        }
    })
}
console.log(authentication("isha", 1324))