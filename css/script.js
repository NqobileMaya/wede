const images = ["images/EBONYBLACK.jpg", "images/EBONYRED.jpg"];
const colors = ["Black", "Red"];
let index = 0;

const pic = document.getElementById("ebony-black-top");
const colorText = document.getElementById("color");
const nextBtn = document.getElementById("next");
const backBtn = document.getElementById("back");

nextBtn.onclick = function() {
  index = (index + 1) % images.length;
  pic.src = images[index];
  colorText.textContent = "Color: " + colors[index];
};

backBtn.onclick = function() {
  index = (index - 1 + images.length) % images.length;
  pic.src = images[index];
  colorText.textContent = "Color: " + colors[index];
};
document.addEventListener("DOMContentLoaded", function() {
  
  // Image slider code - keep this at top
  const images = ["images/EBONYBLACK.JPG", "images/EBONYRED.JPG"];
  const colors = ["Black", "Red"];
  let index = 0;
  const pic = document.getElementById("ebony-black-top");
  const colorText = document.getElementById("color");
  const nextBtn = document.getElementById("next");
  const backBtn = document.getElementById("back");

  nextBtn.onclick = function() {
    index = (index + 1) % images.length;
    pic.src = images[index];
    colorText.textContent = "Color: " + colors[index];
  }

  backBtn.onclick = function() {
    index = (index - 1 + images.length) % images.length;
    pic.src = images[index];
    colorText.textContent = "Color: " + colors[index];
  }

  // Cart functionality
  function updateCartBar() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const bar = document.getElementById("cart-bar");
    const summary = document.getElementById("cart-summary");
    
    if (!bar ||!summary) return;
    
    if (cart.length === 0) {
      bar.classList.remove("show");
      return;
    }
    
    bar.classList.add("show");
    
    const counts = {};
    cart.forEach(item => {
      counts[item.name] = (counts[item.name] || 0) + 1;
    });
    
    summary.innerHTML = Object.keys(counts)
     .map(name => `${counts[name]} ${name} added`)
     .join("<br>");
     }

  const addButtons = document.querySelectorAll(".add-to-cart");
  addButtons.forEach(btn => {
    btn.onclick = function() {
      const item = {
        name: btn.dataset.name,
        price: parseInt(btn.dataset.price),
        img: btn.dataset.img
      };
      
      let cart = JSON.parse(localStorage.getItem("cart")) || [];
      cart.push(item);
      localStorage.setItem("cart", JSON.stringify(cart));
      
      updateCartBar();
    };
  });

  updateCartBar();
});