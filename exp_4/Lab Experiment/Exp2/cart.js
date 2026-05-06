let cart = JSON.parse(localStorage.getItem("cart")) || [];
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}
function addItem() {
    const name = document.getElementById("itemName").value;
    const price = parseFloat(document.getElementById("itemPrice").value);

    if (!name || !price) {
        alert("Enter valid item and price");
        return;
    }
    const existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.qty++;
    } else {
        cart.push({ name, price, qty: 1 });
    }

    document.getElementById("itemName").value = "";
    document.getElementById("itemPrice").value = "";

    updateCart();
}

function increaseQty(index) {
    cart[index].qty++;
    updateCart();
}

function decreaseQty(index) {
    if (cart[index].qty > 1) {
        cart[index].qty--;
    } else {
        cart.splice(index, 1);
    }
    updateCart();
}

/*************  ✨ Windsurf Command ⭐  *************/
/**
 * Clears the cart and updates the display.
 * Does not prompt the user for confirmation, so use with caution.
 */
/*******  b61c6431-aaab-49a5-88b0-11e42463bc5c  *******/
function clearCart() {
    cart = [];
    updateCart();
}


function updateCart() {
    const list = document.getElementById("cartList");
    const totalDisplay = document.getElementById("total");

    list.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {
        total += item.price * item.qty;

        list.innerHTML += `
        <li>
            <span>
                <b>${item.name}</b><br>
                $${item.price} x ${item.qty}
            </span>

            <div>
                <button class="qty-btn" onclick="increaseQty(${index})">+</button>
                <button class="qty-btn" onclick="decreaseQty(${index})">-</button>
            </div>
        </li>
        `;
    });

    totalDisplay.textContent = "Total: $" + total.toFixed(2);

    saveCart();
}

// Initial load
updateCart();
