function login(){
    return new Promise((resolve, reject)=>{

        setTimeout((function(){
            isLoggedin=true;

            if(isLoggedin){
                resolve({userId: 101});
            }else{
                reject("user is not logged in.")
            }
        }),2000)
    })
}

function getCart(userID){
    return new Promise((resolve, reject)=>{
        setTimeout((function(){
            let cart=[
                 { name: "Laptop", price: 50000 },
                { name: "Mouse", price: 1000 },
                { name: "Keyboard", price: 2000 }
            ];
            resolve (cart)

        }),2000)
    })
}
function calculateTotal(cart){
    return new Promise ((resolve, reject)=>{
        let total=0;
        cart.forEach(element => {
            total+=element.price;    
        });
        resolve(total)
    })
}



login()
.then((user)=>{
    console.log("user Id found..cart fetching");
    return getCart(user.userId)
})
.then((cart)=>{
    console.log( "cart found: ",cart);
    return calculateTotal(cart);
})
.then((total)=>{
    console.log("total price:", total)
})
.catch((error)=>{
    console.log("error found", error);
})
.finally(()=>{
    console.log("shopping operation completed")
})