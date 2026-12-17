function Bank(accountHolder, balance){
    this.accountHolder=accountHolder;
    this.balance=balance;

    this.deposit=function(amount){
        this.balance+=amount;
        console.log(amount+" Rupees creadited !")
    };

    this.withdrawal=function(amount){
        if(amount<this.balance){
            this.balance-=amount;
            console.log(amount+" rupees debited , remaining balance is :"+this.balance);
        }else{
            console.log("Insufficient balance !")
        }
    };

    this.displayBalance=function(){
        console.log(accountHolder+" has total remaining balance:"+this.balance);
    }


};

// let account1= new Bank("ashutosh", 100000);
let account2= new Bank("isha", 80000);

// account1.deposit(50000);
// account1.withdrawal(25000);
// account1.displayBalance();

account2.deposit(150000);
account2.withdrawal(255000);
account2.displayBalance();