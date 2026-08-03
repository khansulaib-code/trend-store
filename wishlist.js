const wishlist =
JSON.parse(localStorage.getItem("wishlist")) || [];

const container =
document.getElementById("wishlist-items");

const cards =
JSON.parse(localStorage.getItem("products")) || [];

if(wishlist.length===0){

container.innerHTML="<h2>No Wishlist Items</h2>";

}
else{

wishlist.forEach(id=>{

const product=cards[id];

container.innerHTML+=`

<div class="wishlist-card">

<img src="${product.image}" width="120">

<h2>${product.name}</h2>

<h3>₹${product.price}</h3>

</div>

`;

});

}