// Online Food Ordering & Payment System

class FoodOrder{
    #balance=5000;
    #orderStatus="Pending";
    #deliveryFee=50;
    

    constructor(CustomerName, ItemNmae, FoodPrice){
        this.CustomerName=CustomerName;
        this.ItemNmae=ItemNmae;
        this.FoodPrice=FoodPrice;
    }
    

    placeOrder(){
        if(this.#validateOrder(this.FoodPrice)){
            console.log("order validated successfully");
             this.#calculateTotal(this.FoodPrice)

            if(this.#checkBalance(this.FoodPrice+this.#deliveryFee)){
                this.#processPayment(this.FoodPrice+this.#deliveryFee);
                this.#confirmOrder();
                this.#startDelivery();


            }else{
                console.log("insufficient balance")
            }
            
        }else{
            console.log("invalid food price")
        }

    }


    getOrderStatus(){
        if ( this.#orderStatus!="Pending"){
             return "out for delivery";

        }
       
           
 
        

    }

    getBalance(){
        return this.#balance;
    }



    #validateOrder(){
        return this.FoodPrice>0;
    }

    #checkBalance(amount){
        return (amount)<=this.#balance
    }

    #processPayment(amount){
        this.#balance-=amount;
        console.log("payment successful")
    }
     

    #calculateTotal(amount){
       return amount + this.#deliveryFee;
    }

    #confirmOrder(){
        this.#orderStatus= "order confirmed !"
        console.log(this.#orderStatus);

    }

    #startDelivery(){
        console.log("delivery started.")
    }

}

let order1 = new FoodOrder("Rahul", "Pizza", 500);

order1.placeOrder();

console.log(order1.getOrderStatus());
console.log(order1.getBalance());