// POPUP AUTO SHOW
window.onload = function(){
setTimeout(()=>{
document.getElementById("popup").style.display="flex";
},2000);
};

function closePopup(){
document.getElementById("popup").style.display="none";
}

// BUTTON OFFER
function showOffer(){
alert("🔥 Visit Store Now & Get 30% OFF!");
}

// FILTER PRODUCTS
function filterProducts(type){
let cards = document.querySelectorAll(".card");

cards.forEach(card=>{
card.classList.remove("hide");

if(type !== "all" && !card.classList.contains(type)){
card.classList.add("hide");
}
});
}

// HERO IMAGE SLIDER
let images = [
"https://images.unsplash.com/photo-1516826957135-700dedea698c",
"https://images.unsplash.com/photo-1490578474895-699cd4e2cf59",
"https://images.unsplash.com/photo-1523381210434-271e8be1f52b"
];

let index = 0;

setInterval(()=>{
index = (index + 1) % images.length;
document.querySelector(".hero").style.backgroundImage =
`url(${images[index]})`;
},3000);
