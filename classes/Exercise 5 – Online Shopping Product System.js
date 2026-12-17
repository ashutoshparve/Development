class Product{
    #price;
    #stock
    constructor(name, price, stock){
        this.name= name;
        this.#price=price;
        this.#stock=stock;
    }

    get getProductPrice(){
        return `Price of ${this.name} is ${this.#price}`
    }

    set setProductPrice(newPrice){
        if(newPrice>0){
        this.#price=newPrice;
        }else{
            console.log("Enter valid price !")
        }
    }

    purchase(quantity){
        if(quantity >this.#stock){
            return "out of stock"
        }else{
            this.#stock-=quantity;
            return "Purchase successful!";

        }
        
    }

    get stockprint(){
        return `remaining stock: ${this.#stock}`
    }

    static comparePrice(product1, product2){
        if(product1.#price<product2.#price){
            return `price of ${product1.name} is less than ${product2.name}`
        }else if (product2.#price<product1.#price){
             return `price of ${product2.name} is less than ${product1.name}`

        }else{
            return "prices of both products are same."
        }

    }
}

let pd1= new Product("cricket bat", 5000, 10);
let pd2= new Product("cricket bowl", 2000, 10);
let pd3= new Product("cricket stumps", 1000, 10);


console.log(pd1.getProductPrice);


pd2.setProductPrice=1000;
console.log(pd2.getProductPrice);

console.log(pd3.purchase(5));
console.log(pd3.stockprint);

console.log(Product.comparePrice(pd1,pd2))
