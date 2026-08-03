document.getElementById("name").value =
localStorage.getItem("username") || "";

document.getElementById("email").value =
localStorage.getItem("email") || "";

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let buyNow = JSON.parse(localStorage.getItem("buyNow"));

let total = 0;
let discount = 0;

const checkoutProduct = document.getElementById("checkout-product");
const checkoutTotal = document.getElementById("checkout-total");

// =====================
// SHOW PRODUCTS
// =====================

if (buyNow) {

    total = buyNow.price;

    checkoutProduct.innerHTML = `
        <h3>${buyNow.name}</h3>
        <p>₹${buyNow.price}</p>
        <hr>
    `;

} else {

    cart.forEach(product => {

        total += product.price;

        checkoutProduct.innerHTML += `
            <h3>${product.name}</h3>
            <p>₹${product.price}</p>
            <hr>
        `;

    });

}

checkoutTotal.innerText = total;

// =====================
// APPLY COUPON
// =====================

document.getElementById("apply-coupon").addEventListener("click", () => {

    const code = document.getElementById("coupon").value.trim().toUpperCase();

    discount = 0;

    if (code === "TREND10") {

        discount = total * 0.10;

    } else if (code === "SALE20") {

        discount = total * 0.20;

    } else {

        alert("Invalid Coupon");
        return;

    }

    document.getElementById("discount-price").innerText = discount;

    checkoutTotal.innerText = total - discount;

    document.getElementById("coupon-message").innerText =
    "✅ Coupon Applied Successfully";

});

// =====================
// PLACE ORDER
// =====================

document.getElementById("place-order").addEventListener("click", () => {

    const phone = document.getElementById("phone").value;
    const address = document.getElementById("address").value;
    const city = document.getElementById("city").value;
    const pin = document.getElementById("pincode").value;

    if (
        phone === "" ||
        address === "" ||
        city === "" ||
        pin === ""
    ) {

        alert("Please fill all details");
        return;

    }

    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    orders.push({

        customer: document.getElementById("name").value,
        phone: phone,
        address: address,
        city: city,
        pincode: pin,
        products: buyNow ? [buyNow] : cart,
        total: total - discount,
        status: "Confirmed",
        date: new Date().toLocaleString()

    });

    localStorage.setItem("orders", JSON.stringify(orders));

    localStorage.removeItem("cart");
    localStorage.removeItem("buyNow");

    alert("🎉 Order Placed Successfully!");

    window.location.href = "success.html";

});