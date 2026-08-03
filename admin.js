// =========================
// ADMIN PANEL
// =========================

let products = JSON.parse(localStorage.getItem("products")) || [];

let orders = JSON.parse(localStorage.getItem("orders")) || [];

// ELEMENTS
const productList = document.getElementById("admin-products");

const totalProducts = document.getElementById("total-products");

const totalOrders = document.getElementById("total-orders");

const totalSales = document.getElementById("total-sales");

// UPDATE DASHBOARD

function updateDashboard(){

    totalProducts.innerText = products.length;

    totalOrders.innerText = orders.length;

    let sales = 0;

    orders.forEach(order=>{

        sales += order.total;

    });

    totalSales.innerText = "₹" + sales;

}
// =========================
// SHOW PRODUCTS
// =========================

function showProducts(){

    productList.innerHTML = "";

    products.forEach((product,index)=>{

        productList.innerHTML += `

        <div class="admin-card">

            <div>

                <h3>${product.name}</h3>

                <p>₹${product.price}</p>

                <small>${product.category}</small>

            </div>

            <div>

<button onclick="editProduct(${index})">
    Edit
</button>

<button onclick="deleteProduct(${index})">
    Delete
</button>

</div>

        </div>

        `;

    });

}

// =========================
// DELETE PRODUCT
// =========================

function deleteProduct(index){

    if(confirm("Delete this product?")){

        products.splice(index,1);

        localStorage.setItem(
            "products",
            JSON.stringify(products)
        );

        showProducts();

        updateDashboard();

    }

}
// =========================
// EDIT PRODUCT
// =========================

let editIndex = -1;

function editProduct(index){

    editIndex = index;

    document.getElementById("product-name").value =
    products[index].name;

    document.getElementById("product-price").value =
    products[index].price;

    document.getElementById("product-old-price").value =
    products[index].oldPrice;

    document.getElementById("product-image").value =
    products[index].image;

    document.getElementById("product-category").value =
    products[index].category;

    document.getElementById("add-product").innerText =
    "Update Product";

}
// =========================
// ADD PRODUCT
// =========================

document.getElementById("add-product").addEventListener("click",()=>{

    const name = document.getElementById("product-name").value;

    const price = Number(
        document.getElementById("product-price").value
    );

    const oldPrice = Number(
        document.getElementById("product-old-price").value
    );

    const image = document.getElementById("product-image").value;

    const category =
        document.getElementById("product-category").value;

    if(
        name==="" ||
        price===0 ||
        oldPrice===0 ||
        image===""
    ){

        alert("Please fill all fields");

        return;

    }
    if(editIndex != -1){

    products[editIndex] = {

        id: products[editIndex].id,

        name: name,

        price: price,

        oldPrice: oldPrice,

        image: image,

        category: category,

        stock: true,

        rating: 5

    };

    editIndex = -1;

    document.getElementById("add-product").innerText =
    "Add Product";

}
else{
  
  products.push({

        id: Date.now(),

        name: name,

        price: price,

        oldPrice: oldPrice,

        image: image,

        category: category,

        stock: true,

        rating: 5

    });

  }

    localStorage.setItem(
        "products",
        JSON.stringify(products)
    );

    showProducts();

    updateDashboard();

    // Clear form
    document.getElementById("product-name").value = "";
    document.getElementById("product-price").value = "";
    document.getElementById("product-old-price").value = "";
    document.getElementById("product-image").value = "";

    alert("✅ Product Added Successfully");

});

// =========================
// INITIAL LOAD
// =========================

showProducts();

updateDashboard();
// =========================
// SHOW ALL ORDERS
// =========================

const adminOrders = document.getElementById("admin-orders");

function showOrders(){

    adminOrders.innerHTML = "";

    if(orders.length===0){

        adminOrders.innerHTML="<h3>No Orders Found</h3>";

        return;

    }

    orders.forEach((order,index)=>{

        adminOrders.innerHTML += `

        <div class="order-card">

            <h3>Order #${index+1}</h3>

            <p><b>Name :</b> ${order.name}</p>

            <p><b>Phone :</b> ${order.phone}</p>

            <p><b>Address :</b> ${order.address}</p>

            <p><b>City :</b> ${order.city}</p>

            <p><b>Pincode :</b> ${order.pincode}</p>

            <p><b>Total :</b> ₹${order.total}</p>

            <p><b>Date :</b> ${order.date}</p>

            <p><b>Status :</b> ${order.status}</p>

            <select onchange="changeStatus(${index},this.value)">

                <option value="Confirmed">Confirmed</option>

                <option value="Shipped">Shipped</option>

                <option value="Out for Delivery">Out for Delivery</option>

                <option value="Delivered">Delivered</option>

            </select>

        </div>

        `;

    });

}
showOrders();