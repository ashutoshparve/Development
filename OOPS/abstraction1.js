class Payment{
    #balance=5000;
    

    //user can inly call this function , uneccessary details are hidden
    withdraw(amount){
        if(amount<=0){
            console.log("Invalid amount")
            return;
        }
        if(this.#checkbalance(amount)){
            this.#processpayment(amount);
            this.#paymentDespense()

        }else{
            console.log("insufficient balance");
            return;
        }

    }
    // checking amount is smaller than current balnce if not return false else true.
    #checkbalance(amount){
        return amount<=this.#balance;
    }
     

    //processing payment (deducting amount from current balance)
    #processpayment(amount){
        this.#balance-amount;
        console.log("Transaction successful")
    };
     

    //despencing payment 
    #paymentDespense(){
        console.log("Pyament dispense successful");
    }

}

let p1= new Payment();
p1.withdraw(1000);