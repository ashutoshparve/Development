class Bankname {
    #balance;
    constructor(holdername, intialbalance){
        this.holdername=holdername;
        this.#balance= intialbalance;
    }

    get getbalance(){
        console.log("current balance: ",this.#balance)
    }

    set setbalance(amount){
        this.#balance+=amount;
        console.log(amount," amoount credited")
    }

    withdrwal (amount){
        if(amount<this.#balance){
            this.#balance-=amount
            console.log(amount," amount withdrawed")
        }
    }


}

let acc1= new Bankname("kris", 1000)
// console.log(acc1.#balance)

acc1.getbalance;
acc1.setbalance= 1000;
acc1.getbalance;
acc1.withdrwal(50)
