// Cart data
let cartCount = 0;
let totalPrice = 0;

// Create top cart bar dynamically
const cartBar = document.createElement("div");
cartBar.style.cssText = `
    position: sticky;
    top: 0;
    background: #222;
    color: white;
    padding: 15px;
    display: flex;
    justify-content: center;
    gap: 40px;
    font-size: 18px;
    z-index: 999;
`;

cartBar.innerHTML = `
    <div>🛒 Items: <span id="cartCount">0</span></div>
    <div>💰 Total: ৳<span id="totalPrice">0</span></div>
`;

document.body.prepend(cartBar);

// Select all buttons
const buttons = document.querySelectorAll(".card button");

buttons.forEach((btn) => {
    btn.addEventListener("click", function () {
        
        const card = this.parentElement;
        
        // Price extract
        let priceText = card.querySelector("p").innerText;
        let price = parseInt(priceText.replace(/[^0-9]/g, ""));

        cartCount++;
        totalPrice += price;

        document.getElementById("cartCount").innerText = cartCount;
        document.getElementById("totalPrice").innerText = totalPrice;

        alert("Item added to cart!");
    });
});