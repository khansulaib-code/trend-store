const orders = JSON.parse(localStorage.getItem("orders")) || [];

const list = document.getElementById("orders-list");

if (orders.length === 0) {

    list.innerHTML = "<h2>No Orders Yet</h2>";

}
else {

    orders.reverse().forEach(order => {

        list.innerHTML += `

        <div class="order-card">

            <h2>${order.customer}</h2>

            <p>📞 ${order.phone}</p>

            <p>📍 ${order.address}</p>

            <p>🏙️ ${order.city}</p>

            <p>💰 ₹${order.total}</p>

            <p>📅 ${order.date}</p>

            <p>✅ ${order.status}</p>

        </div>

        <hr>

        `;

    });

}
// =========================
// ORDER TRACKING DEMO
// =========================

const step1 = document.getElementById("step1");
const step2 = document.getElementById("step2");
const step3 = document.getElementById("step3");
const step4 = document.getElementById("step4");

const line1 = document.getElementById("line1");
const line2 = document.getElementById("line2");
const line3 = document.getElementById("line3");

// After 3 seconds
setTimeout(() => {

    step2.classList.add("active");
    line1.classList.add("active");

}, 3000);

// After 6 seconds
setTimeout(() => {

    step3.classList.add("active");
    line2.classList.add("active");

}, 6000);

// After 9 seconds
setTimeout(() => {

    step4.classList.add("active");
    line3.classList.add("active");

}, 9000);