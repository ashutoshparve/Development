
async function payment() {
    console.log("loading started...")

try
{
    const response= await fetch( "https://example.com/api/payment");

if(! response.ok){
    throw new Error("something went wrong..")
}

let result= response.json();
console.log("payment successful",result)
}
catch(error){
    console.log("error:", error.message)

}
finally{

    console.log("loading stopped")
}
}


payment()