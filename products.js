// =========================
// PRODUCTS DATABASE
// =========================

let products = JSON.parse(localStorage.getItem("products"));

if(!products){

products=[

{
id:1,
name:"Premium Gym Socks",
price:199,
oldPrice:249,
image:"images/socks.jpg",
category:"socks",
stock:true,
rating:5
},

{
id:2,
name:"Bluetooth Earbuds",
price:999,
oldPrice:1199,
image:"images/earbuds.jpg",
category:"gadgets",
stock:true,
rating:5
},

{
id:3,
name:"Premium Rakhi",
price:149,
oldPrice:199,
image:"images/rakhi.jpg",
category:"rakhi",
stock:true,
rating:5
}

];

localStorage.setItem(
"products",
JSON.stringify(products)
);

}