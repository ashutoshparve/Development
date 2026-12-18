class Payment{
    #balance=5000;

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

    #checkbalance(amount){
        return amount<=this.#balance;
    }

    #processpayment(amount){
        this.#balance-amount;
        console.log("Transaction successful")
    };

    #paymentDespense(){
        console.log("Pyament dispense successful");
    }

}

let p1= new Payment();
p1.withdraw(1000);