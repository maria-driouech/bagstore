// ================= PRODUCTS =================

const products = [

{
name:"Gucci Handbag",
price:899,
image:"images/gucci-handbag.jpg",
rating:5,
sale:true
},

{
name:"Nike Backpack",
price:299,
image:"images/nike-backpack.jpg",
rating:4,
sale:false
},

{
name:"Samsonite Laptop Bag",
price:599,
image:"images/samsonite-laptop.jpg",
rating:5,
sale:true
},

{
name:"Travel Bag",
price:399,
image:"images/travel-bag.jpg",
rating:4,
sale:false
},

{
name:"Louis Vuitton Handbag",
price:1899,
image:"images/louis-vuitton.jpg",
rating:5,
sale:true
},

{
name:"Chanel Flap Bag",
price:2499,
image:"images/chanel-flap.jpg",
rating:5,
sale:true
},

{
name:"Adidas Backpack",
price:269,
image:"images/adidas-backpack.jpg",
rating:4,
sale:false
},

{
name:"Coach Bag",
price:1099,
image:"images/coach-bag.jpg",
rating:5,
sale:false
},

{
name:"Dell Laptop Bag",
price:349,
image:"images/dell-laptop.jpg",
rating:4,
sale:false
},

{
name:"Michael Kors Bag",
price:999,
image:"images/michael-kors.jpg",
rating:5,
sale:true
},

{
name:"Tommy Hilfiger Classic Bag",
price:299,
image:"images/tommy-hilfiger-bag.jpg",
rating:4,
sale:false
},

{
name:"Prada Leather Handbag",
price:999,
image:"images/prada-handbag.jpg",
rating:5,
sale:true
},

{
name:"Louis Vuitton Travel Bag",
price:1299,
image:"images/lv-travel-bag.jpg",
rating:5,
sale:true
},

{
name:"Puma Backpack",
price:249,
image:"images/puma-backpack.jpg",
rating:4,
sale:false
},

{
name:"American Tourister",
price:699,
image:"images/american-tourister.jpg",
rating:5,
sale:false
}

];



// ================= DISPLAY PRODUCTS =================


const productContainer =
document.getElementById("products");



function displayProducts(list){


if(!productContainer) return;


productContainer.innerHTML="";



list.forEach(product=>{


let index = products.indexOf(product);



productContainer.innerHTML += `


<div class="card">


${product.sale ? 
'<span class="sale">SALE</span>' 
: ''}



<button class="favorite"
onclick="addFavorite(${index})">
❤️
</button>



<img src="${product.image}" 
alt="${product.name}">



<h3>${product.name}</h3>



<p>
${"⭐".repeat(product.rating)}
</p>



<p>
${product.price} RMB
</p>



<button onclick="addToCart(${index})">
Add To Cart 🛒
</button>



</div>


`;

});


}



displayProducts(products);




// ================= SEARCH =================


const searchBar =
document.getElementById("searchBar");



if(searchBar){


searchBar.addEventListener("input",function(){


let value =
searchBar.value.toLowerCase();



let result =
products.filter(product=>

product.name.toLowerCase()
.includes(value)

);



displayProducts(result);



});


}




// ================= ADD TO CART =================



function addToCart(index){


let cart =
JSON.parse(localStorage.getItem("cart"))
|| [];



cart.push(products[index]);



localStorage.setItem(
"cart",
JSON.stringify(cart)
);



updateCartCount();



alert(
products[index].name+
" added to cart!"
);



}




// ================= CART COUNTER =================



function updateCartCount(){


let cart =
JSON.parse(localStorage.getItem("cart"))
|| [];



let counter =
document.getElementById("cartCount");



if(counter){

counter.innerHTML =
cart.length;

}


}



updateCartCount();






// ================= FAVORITE =================



function addFavorite(index){


let favorites =
JSON.parse(localStorage.getItem("favorites"))
|| [];



favorites.push(products[index]);



localStorage.setItem(
"favorites",
JSON.stringify(favorites)
);



alert("❤️ Added to favorites");


}






// ================= CART PAGE =================



const cartContainer =
document.getElementById("cart-items");



if(cartContainer){


let cart =
JSON.parse(localStorage.getItem("cart"))
|| [];



let total=0;



if(cart.length===0){


cartContainer.innerHTML=
"<h3>Your cart is empty</h3>";


}



cart.forEach((item,index)=>{


total += item.price;



cartContainer.innerHTML += `


<div class="card">


<img src="${item.image}">


<h3>${item.name}</h3>


<p>${item.price} RMB</p>



<button onclick="removeItem(${index})">
Remove
</button>


</div>


`;



});



let totalText =
document.getElementById("total");



if(totalText){

totalText.innerHTML=
"Total: "+total+" RMB";

}



}






// ================= REMOVE ITEM =================



function removeItem(index){


let cart =
JSON.parse(localStorage.getItem("cart"))
|| [];



cart.splice(index,1);



localStorage.setItem(
"cart",
JSON.stringify(cart)
);



location.reload();


}






// ================= CHECKOUT =================



const checkoutForm =
document.getElementById("checkout-form");



if(checkoutForm){


checkoutForm.addEventListener("submit",
function(e){


e.preventDefault();



alert(
"🎉 Your order has been placed successfully!"
);



localStorage.removeItem("cart");



window.location.href="index.html";



});


}