
// =========================
// TREND STORE SCRIPT
// =========================

// ---------- LOCAL STORAGE ----------

let savedCart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

let cart = 0;
let total = 0;

// ---------- ELEMENTS ----------

const productContainer = document.getElementById("product-container");

const cartCount = document.getElementById("cart-count");
const cartItems = document.getElementById("cart-items");
const emptyCart = document.getElementById("empty-cart");
const totalPrice = document.getElementById("total-price");

const cartButton = document.querySelector(".cart");
const cartSidebar = document.getElementById("cart-sidebar");
const closeCart = document.getElementById("close-cart");

const checkoutBtn = document.getElementById("checkout-btn");

const search = document.getElementById("search");

const loginBtn = document.getElementById("login-page");
const logoutBtn = document.getElementById("logout-btn");

const modal = document.getElementById("product-modal");
const closeModal = document.getElementById("close-modal");

const modalImage = document.getElementById("modal-image");
const modalTitle = document.getElementById("modal-title");
const modalPrice = document.getElementById("modal-price");
const modalDescription = document.getElementById("modal-description");

// ---------- LOAD PRODUCTS ----------

function loadProducts() {

    productContainer.innerHTML = "";

    products.forEach((product,index)=>{

        productContainer.innerHTML += `

        <div class="card" data-category="${product.category}">

            <span class="discount">
            -${Math.round(((product.oldPrice-product.price)/product.oldPrice)*100)}%
            </span>

            <span class="heart ${wishlist.includes(index) ? "active" : ""}">
            ❤
            </span>

            <img src="${product.image}" class="product-img">

            <h3>${product.name}</h3>

            <p class="stock">
            ${product.stock ? "✅ In Stock" : "❌ Out Of Stock"}
            </p>

            <p class="old-price">₹${product.oldPrice}</p>

            <p class="price">₹${product.price}</p>

            <p class="delivery">
            🚚 Free Delivery in 3-5 Days
            </p>

            <div class="user-rating">

                <span>Rate :</span>

                <span class="star">⭐</span>
                <span class="star">⭐</span>
                <span class="star">⭐</span>
                <span class="star">⭐</span>
                <span class="star">⭐</span>

            </div>

            <button class="add-cart">
            Add To Cart
            </button>

            <button class="buy-now">
            Buy Now
            </button>

        </div>

        `;

    });

}

loadProducts();


// =========================
// DYNAMIC ELEMENTS
// =========================

let cards = document.querySelectorAll(".card");
let addButtons = document.querySelectorAll(".add-cart");
let buyButtons = document.querySelectorAll(".buy-now");
let hearts = document.querySelectorAll(".heart");

// =========================
// SEARCH
// =========================

search.addEventListener("keyup", () => {

    const value = search.value.toLowerCase();

    cards.forEach(card => {

        const name = card.querySelector("h3").innerText.toLowerCase();

        if(name.includes(value)){

            card.style.display = "block";

        }else{

            card.style.display = "none";

        }

    });

});

// =========================
// CART SIDEBAR
// =========================

cartButton.addEventListener("click",()=>{

    cartSidebar.classList.add("open");

});

closeCart.addEventListener("click",()=>{

    cartSidebar.classList.remove("open");

});

// =========================
// WISHLIST
// =========================

hearts.forEach((heart,index)=>{

    heart.addEventListener("click",()=>{

        heart.classList.toggle("active");

        if(heart.classList.contains("active")){

            if(!wishlist.includes(index)){

                wishlist.push(index);

            }

        }else{

            wishlist = wishlist.filter(id=>id!==index);

        }

        localStorage.setItem(
            "wishlist",
            JSON.stringify(wishlist)
        );

    });

});
// =========================
// CREATE CART ITEM
// =========================

function createCartItem(name, price, save = false){

    const item = document.createElement("div");

    item.innerHTML = `
        <div class="cart-item">

            <h4>${name}</h4>

            <p>₹${price}</p>

            <div class="qty-box">

                <button class="minus">-</button>

                <span class="qty">1</span>

                <button class="plus">+</button>

            </div>

            <button class="remove-btn">
            Remove
            </button>

            <hr>

        </div>
    `;

    emptyCart.style.display = "none";

    cartItems.appendChild(item);

    cart++;
    cartCount.innerText = cart;

    total += price;
    totalPrice.innerText = total;

    if(save){

        savedCart.push({
            name:name,
            price:price
        });

        localStorage.setItem(
            "cart",
            JSON.stringify(savedCart)
        );

    }

    let qty = 1;

    const qtyText = item.querySelector(".qty");

    item.querySelector(".plus").addEventListener("click",()=>{

        qty++;

        qtyText.innerText = qty;

        total += price;

        totalPrice.innerText = total;

    });

    item.querySelector(".minus").addEventListener("click",()=>{

        if(qty>1){

            qty--;

            qtyText.innerText = qty;

            total -= price;

            totalPrice.innerText = total;

        }

    });

    item.querySelector(".remove-btn").addEventListener("click",()=>{

        total -= qty*price;

        totalPrice.innerText = total;

        cart--;

        cartCount.innerText = cart;

        item.remove();

        savedCart = savedCart.filter(
            p => !(p.name===name && p.price===price)
        );

        localStorage.setItem(
            "cart",
            JSON.stringify(savedCart)
        );

        if(cartItems.children.length===1){

            emptyCart.style.display="block";

        }

    });

}

// =========================
// ADD TO CART
// =========================

addButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        const card = button.parentElement;

        const name =
        card.querySelector("h3").innerText;

        const price = Number(

            card.querySelector(".price")
            .innerText
            .replace("₹","")
            .replace(",","")

        );

        createCartItem(name,price,true);

        showToast("✅ Product Added To Cart");

    });

});

// =========================
// BUY NOW
// =========================

buyButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        const card = button.parentElement;

        const name =
        card.querySelector("h3").innerText;

        const price = Number(

            card.querySelector(".price")
            .innerText
            .replace("₹","")
            .replace(",","")

        );

        localStorage.setItem(

            "buyNow",

            JSON.stringify({
                name:name,
                price:price
            })

        );

        window.location.href="checkout.html";

    });

});

// =========================
// LOAD SAVED CART
// =========================

savedCart.forEach(product=>{

    createCartItem(
        product.name,
        product.price
    );

});
// =========================
// PRODUCT MODAL
// =========================

cards.forEach(card => {

    const img = card.querySelector("img");

    img.addEventListener("click", () => {

        modal.style.display = "flex";

        modalImage.src = img.src;
        modalTitle.innerText = card.querySelector("h3").innerText;
        modalPrice.innerText = card.querySelector(".price").innerText;

        modalDescription.innerText =
        "Premium quality product with fast delivery and easy return.";

    });

});

closeModal.addEventListener("click", () => {

    modal.style.display = "none";

});

window.addEventListener("click", (e) => {

    if(e.target === modal){

        modal.style.display = "none";

    }

});

// =========================
// CATEGORY FILTER
// =========================

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        const category = button.dataset.filter;

        cards.forEach(card=>{

            if(category==="all" || card.dataset.category===category){

                card.style.display="block";

            }else{

                card.style.display="none";

            }

        });

    });

});

// =========================
// LOGIN / LOGOUT
// =========================

const savedUser = localStorage.getItem("username");

if(savedUser){

    loginBtn.innerHTML = "👤 " + savedUser;

    logoutBtn.style.display = "inline-block";

}

loginBtn.addEventListener("click",()=>{

    if(!savedUser){

        window.location.href = "login.html";

    }

});

logoutBtn.addEventListener("click",()=>{

    localStorage.removeItem("username");
    localStorage.removeItem("email");

    alert("Logged Out Successfully");

    location.reload();

});

// =========================
// PRODUCT RATING
// =========================

const ratings = document.querySelectorAll(".user-rating");

ratings.forEach(rating=>{

    const stars = rating.querySelectorAll(".star");

    stars.forEach((star,index)=>{

        star.addEventListener("click",()=>{

            stars.forEach((s,i)=>{

                if(i<=index){

                    s.classList.add("active");

                }else{

                    s.classList.remove("active");

                }

            });

        });

    });

});

// =========================
// CHECKOUT
// =========================

checkoutBtn.addEventListener("click",()=>{

    if(cart===0){

        alert("🛒 Your cart is empty!");

        return;

    }

    localStorage.removeItem("buyNow");

    window.location.href="checkout.html";

});