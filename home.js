//cons mean variable cannot be re-assigned
// products is variable name
// [........] is array, so we put the product inside array
    const products = [
    { id : 1, name:"Totebag ⋆˚࿔", price: 350000},
    {id : 2, name:"Pins ✧˖°. ", price: 5000},
    {id : 3, name:"Keychains .☘︎ ݁˖", price: 15000},
    {id : 4, name:"Stickers ⋆.˚", price: 10000},
    {id : 5, name:"Crow Doll ⋆✴︎˚｡⋆", price: 15000},
    {id : 6, name:"Blind Box ｡𖦹°‧", price: 240000},
    {id : 7, name:"Phone Strap ✧˖°.", price: 15000},
    {id : 8, name:"Photo Card ── .✦", price: 27000},
]

//localStorage.getItem("cart") is storage in the brower, "cart" to get the saved cart
//JJSON.parse(...) data in localstorage is stored as test (a string)
// || is OR
// [] empty array

// Load the saved shopping cart from browser, if theres none, start with an empty cart
let cart = JSON.parse(localStorage.getItem("cart")) || [];
updateCartCount();

// for add to cart button
//to find all HTML elements in the class ".add-to-cart"
//button.addEventListener("click,()=>{.....} is tell to browser "when this is)
//const product[home] gets the product info from the product list
document.querySelectorAll(".add-to-cart").forEach((button, home) => {
 button.addEventListener("click", () => {
   const product = products[home];


        //check if already in the cart
        //if its already there then increase quantity by 1 if not found add no object to the cart
       let existing = cart.find(item => item.id === product.id);
   if (existing) {
     existing.quantity += 1;
   } else {
     cart.push({ ...product, quantity: 1 });
   }

        //LocalStorage setItem("cart". JSON.stringify(cart))
        //this is your cart into browser localstorage
        //cart is keynmae where youllstore the data
        //JSON.stringify(cart) converts ur js array into text string
        //alert("${product.name} addedto cart!!"); is message
        localStorage.setItem("cart", JSON.stringify(cart));
   updateCartCount();
   alert(`${product.name} added to cart! ദ്ദി(˵ •̀ ᴗ - ˵ ) ✧`);
 });
});



//function updateCartCount() defined function
//document.getElementById("cart-count") us looks for an HTML element by ID (cart count)
//text.content is the change text inside HTML 
//cart.reduce((sum,item) => sum +itemquan)
function updateCartCount() {
 document.getElementById("cart-count").textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}
