function devidePromise(a,b){

    return new Promise((resolve, reject)=>{
        devide(a,b,(result,error)=>{
            if(error){
                reject(error);
            }else{
                resolve(result);
            }

        })
    })

}

function devide(a,b, callback){
    if(b==0){
        callback(null, "cant devide with zero");
    }else{
        callback("success !",null);
    }
}

devidePromise(10,2)
.then((result)=>{
    console.log(result);
})
.catch((result)=>{
    console.log(result)
})