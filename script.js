// =========================
// TREND STORE SCRIPT
// FIRESTORE VERSION
// =========================

import {
    db,
    collection,
    getDocs
} from "./firebase.js";


// =========================
// LOCAL STORAGE
// =========================

let savedCart =
    JSON.parse(localStorage.getItem("cart")) || [];

let wishlist =
    JSON.parse(localStorage.getItem("wishlist")) || [];

let products = [];

let cart = 0;
let total = 0;


// =========================
// ELEMENTS
// =========================

const productContainer =
    document.getElementById("product-container");

const cartCount =
    document.getElementById("cart-count");

const cartItems =
    document.getElementById("cart-items");

const emptyCart =
    document.getElementById("empty-cart");

const totalPrice =
    document.getElementById("total-price");

const cartButton =
    document.querySelector(".cart");

const cartSidebar =
    document.getElementById("cart-sidebar");

const closeCart =
    document.getElementById("close-cart");

const checkoutBtn =
    document.getElementById("checkout-btn");

const search =
    document.getElementById("search");

const loginBtn =
    document.getElementById("login-page");

const logoutBtn =
    document.getElementById("logout-btn");

const modal =
    document.getElementById("product-modal");

const closeModal =
    document.getElementById("close-modal");

const modalImage =
    document.getElementById("modal-image");

const modalTitle =
    document.getElementById("modal-title");

const modalPrice =
    document.getElementById("modal-price");

const modalDescription =
    document.getElementById("modal-description");


// =========================
// LOAD PRODUCTS FROM FIRESTORE
// =========================

async function loadProductsFromFirestore() {

    try {

        console.log("Loading products from Firestore...");

        const snapshot =
            await getDocs(
                collection(db, "products")
            );

        products = [];

        snapshot.forEach((productDoc) => {

            products.push({

                id: productDoc.id,

                ...productDoc.data()

            });

        });

        console.log(
            "Products loaded:",
            products
        );

        loadProducts();

    } catch (error) {

        console.error(
            "Firestore Error:",
            error
        );

        productContainer.innerHTML = `
            <p style="text-align:center;">
                ❌ Products load nahi ho paaye.
            </p>
        `;

    }

}


// =========================
// DISPLAY PRODUCTS
// =========================

function loadProducts() {

    productContainer.innerHTML = "";

    if (products.length === 0) {

        productContainer.innerHTML = `
            <p style="text-align:center;">
                No Products Available
            </p>
        `;

        return;

    }

    products.forEach((product, index) => {

        const oldPrice =
            Number(product.oldPrice) || 0;

        const price =
            Number(product.price) || 0;

        let discount = 0;

        if (oldPrice > 0) {

            discount =
                Math.round(
                    ((oldPrice - price) / oldPrice) * 100
                );

        }


        productContainer.innerHTML += `

        <div
            class="card"
            data-category="${product.category || ""}"
        >

            <span class="discount">
                -${discount}%
            </span>


            <span
                class="heart ${
                    wishlist.includes(index)
                    ? "active"
                    : ""
                }"
                data-index="${index}"
            >
                ❤
            </span>


            <img
                src="${product.image || ""}"
                class="product-img"
                alt="${product.name || "Product"}"
            >


            <h3>
                ${product.name || "Product"}
            </h3>


            <p class="stock">

                ${
                    product.stock
                    ? "✅ In Stock"
                    : "❌ Out Of Stock"
                }

            </p>


            <p class="old-price">
                ₹${oldPrice}
            </p>


            <p class="price">
                ₹${price}
            </p>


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


            <button
                class="buy-now"
                ${product.stock ? "" : "disabled"}
            >
                Buy Now
            </button>

        </div>

        `;

    });


    // Important:
    // Products render hone ke BAAD
    // buttons/cards ko select karenge.

    setupProductEvents();

}


// =========================
// PRODUCT EVENTS
// =========================

function setupProductEvents() {

    const cards =
        document.querySelectorAll(".card");

    const addButtons =
        document.querySelectorAll(".add-cart");

    const buyButtons =
        document.querySelectorAll(".buy-now");

    const hearts =
        document.querySelectorAll(".heart");


    // =========================
    // ADD TO CART
    // =========================

    addButtons.forEach((button, index) => {

        button.addEventListener("click", () => {

            const product =
                products[index];

            if (!product) return;

            createCartItem(
                product.name,
                Number(product.price),
                true
            );

            if (typeof showToast === "function") {

                showToast(
                    "✅ Product Added To Cart"
                );

            }

        });

    });


    // =========================
    // BUY NOW
    // =========================

    buyButtons.forEach((button, index) => {

        button.addEventListener("click", () => {

            const product =
                products[index];

            if (!product) return;

            localStorage.setItem(
                "buyNow",
                JSON.stringify({

                    name: product.name,

                    price: Number(product.price),

                    image: product.image || ""

                })
            );

            window.location.href =
                "checkout.html";

        });

    });


    // =========================
    // WISHLIST
    // =========================

    hearts.forEach((heart, index) => {

        heart.addEventListener("click", () => {

            heart.classList.toggle("active");


            if (
                heart.classList.contains("active")
            ) {

                if (!wishlist.includes(index)) {

                    wishlist.push(index);

                }

            } else {

                wishlist =
                    wishlist.filter(
                        id => id !== index
                    );

            }


            localStorage.setItem(
                "wishlist",
                JSON.stringify(wishlist)
            );

        });

    });


    // =========================
    // PRODUCT MODAL
    // =========================

    cards.forEach((card, index) => {

        const img =
            card.querySelector(".product-img");

        if (!img) return;


        img.addEventListener("click", () => {

            const product =
                products[index];

            if (!product) return;


            modal.style.display = "flex";

            modalImage.src =
                product.image || "";

            modalTitle.innerText =
                product.name || "Product";

            modalPrice.innerText =
                "₹" + Number(product.price || 0);

            modalDescription.innerText =
                "Premium quality product with fast delivery and easy return.";

        });

    });


    // =========================
    // PRODUCT RATINGS
    // =========================

    const ratings =
        document.querySelectorAll(".user-rating");


    ratings.forEach(rating => {

        const stars =
            rating.querySelectorAll(".star");


        stars.forEach((star, starIndex) => {

            star.addEventListener(
                "click",
                () => {

                    stars.forEach(
                        (s, i) => {

                            if (
                                i <= starIndex
                            ) {

                                s.classList.add(
                                    "active"
                                );

                            } else {

                                s.classList.remove(
                                    "active"
                                );

                            }

                        }
                    );

                }
            );

        });

    });

}


// =========================
// START FIRESTORE
// =========================

loadProductsFromFirestore();
// =========================
// CART SIDEBAR
// =========================

cartButton.addEventListener("click", () => {

    cartSidebar.classList.add("open");

});


closeCart.addEventListener("click", () => {

    cartSidebar.classList.remove("open");

});


// =========================
// CREATE CART ITEM
// =========================

function createCartItem(name, price, save = false) {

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


    // =========================
    // SAVE CART
    // =========================

    if (save) {

        savedCart.push({

            name: name,

            price: price

        });


        localStorage.setItem(
            "cart",
            JSON.stringify(savedCart)
        );

    }


    let qty = 1;


    const qtyText =
        item.querySelector(".qty");


    // =========================
    // PLUS
    // =========================

    item
        .querySelector(".plus")
        .addEventListener("click", () => {

            qty++;

            qtyText.innerText = qty;

            total += price;

            totalPrice.innerText = total;

        });


    // =========================
    // MINUS
    // =========================

    item
        .querySelector(".minus")
        .addEventListener("click", () => {

            if (qty > 1) {

                qty--;

                qtyText.innerText = qty;

                total -= price;

                totalPrice.innerText = total;

            }

        });


    // =========================
    // REMOVE
    // =========================

    item
        .querySelector(".remove-btn")
        .addEventListener("click", () => {

            total -= qty * price;

            totalPrice.innerText = total;


            cart--;

            cartCount.innerText = cart;


            item.remove();


            savedCart =
                savedCart.filter(
                    p =>
                        !(
                            p.name === name &&
                            p.price === price
                        )
                );


            localStorage.setItem(
                "cart",
                JSON.stringify(savedCart)
            );


            if (cart === 0) {

                emptyCart.style.display =
                    "block";

            }

        });

}


// =========================
// LOAD SAVED CART
// =========================

savedCart.forEach(product => {

    createCartItem(
        product.name,
        Number(product.price)
    );

});


// =========================
// SEARCH
// =========================

search.addEventListener("keyup", () => {

    const value =
        search.value.toLowerCase().trim();


    const cards =
        document.querySelectorAll(".card");


    cards.forEach(card => {

        const name =
            card
                .querySelector("h3")
                .innerText
                .toLowerCase();


        if (name.includes(value)) {

            card.style.display =
                "block";

        } else {

            card.style.display =
                "none";

        }

    });

});


// =========================
// CATEGORY FILTER
// =========================

const filterButtons =
    document.querySelectorAll(".filter-btn");


filterButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            const category =
                button.dataset.filter;


            const cards =
                document.querySelectorAll(".card");


            cards.forEach(card => {

                if (
                    category === "all" ||
                    card.dataset.category === category
                ) {

                    card.style.display =
                        "block";

                } else {

                    card.style.display =
                        "none";

                }

            });

        }
    );

});


// =========================
// PRODUCT MODAL CLOSE
// =========================

closeModal.addEventListener("click", () => {

    modal.style.display = "none";

});


window.addEventListener("click", (event) => {

    if (event.target === modal) {

        modal.style.display = "none";

    }

});


// =========================
// LOGIN / LOGOUT
// =========================

const savedUser =
    localStorage.getItem("username");


if (savedUser) {

    loginBtn.innerHTML =
        "👤 " + savedUser;

    logoutBtn.style.display =
        "inline-block";

}


loginBtn.addEventListener("click", () => {

    if (!savedUser) {

        window.location.href =
            "login.html";

    }

});


logoutBtn.addEventListener("click", () => {

    localStorage.removeItem(
        "username"
    );

    localStorage.removeItem(
        "email"
    );


    alert(
        "Logged Out Successfully"
    );


    location.reload();

});
// =========================
// CHECKOUT
// =========================

checkoutBtn.addEventListener("click", () => {

    if (cart === 0) {

        alert("🛒 Your cart is empty!");

        return;

    }

    // Cart checkout ke time buyNow ko remove karenge
    localStorage.removeItem("buyNow");

    window.location.href = "checkout.html";

});


// =========================
// UPDATE CART COUNT
// =========================

function updateCartDisplay() {

    cartCount.innerText = cart;

    totalPrice.innerText = total;


    if (cart === 0) {

        emptyCart.style.display = "block";

    } else {

        emptyCart.style.display = "none";

    }

}


// =========================
// INITIAL CART DISPLAY
// =========================

updateCartDisplay();


// =========================
// DEBUG INFORMATION
// =========================

console.log("================================");
console.log("🔥 TREND STORE STARTED");
console.log("🔥 Firestore Product System Active");
console.log("🛒 Cart System Active");
console.log("❤️ Wishlist System Active");
console.log("🔍 Search System Active");
console.log("🏷️ Category Filter Active");
console.log("================================");