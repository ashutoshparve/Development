const cart = {
    items: [],
    totalAmount: 0,

    // Add item
    addItem: function (itemName, price) {

        this.items.push({
            itemName: itemName,
            price: price
        });

        this.totalAmount += price;

        console.log(itemName + " added successfully");
    },

    // Display cart
    displayCart: function () {

        console.log("Shopping Cart:");

        this.items.forEach((item) => {
            console.log(item.itemName + " - ₹" + item.price);
        });

        console.log("Total Amount: ₹" + this.totalAmount);
    },

    // Remove item using filter()
    removeItem: function (removeName) {

        let removedItem = this.items.filter((item) => {
            return item.itemName === removeName;
        });

        if (removedItem.length > 0) {

            let removedPrice = 0;

            removedItem.forEach((item) => {
                removedPrice += item.price;
            });

            this.items = this.items.filter((item) => {
                return item.itemName !== removeName;
            });

            this.totalAmount -= removedPrice;

            console.log(removeName + " removed successfully");

        } else {
            console.log(removeName + " not found in cart");
        }
    }
};


// Test your cart

cart.addItem("Keyboard", 1500);
cart.addItem("Mouse", 700);
cart.addItem("Monitor", 8000);

cart.displayCart();

cart.removeItem("Mouse");

cart.displayCart();