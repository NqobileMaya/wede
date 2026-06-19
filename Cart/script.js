document.addEventListener("DOMContentLoaded", function() {
  
  // Image slider for EBONY crop top
  const images = ["images/EBONYBLACK.jpg", "images/EBONYRED.jpg"];
  const colors = ["Black", "Red"];
  let index = 0;
  const pic = document.getElementById("ebony-black-top");
  const colorText = document.getElementById("color");
  const nextBtn = document.getElementById("next");
  const backBtn = document.getElementById("back");

  if (nextBtn) {
    nextBtn.onclick = function() {
      index = (index + 1) % images.length;
      pic.src = images[index];
      colorText.textContent = "Color: " + colors[index];
    }
  }

  if (backBtn) {
    backBtn.onclick = function() {
      index = (index - 1 + images.length) % 
      images.length;
      pic.src = images[index];
      colorText.textContent = "Color: " + colors[index];
    }
  }

  // Cart functionality with quantity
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
    
    summary.innerHTML = cart.map(item => 
      `${item.qty} x ${item.name}`
    ).join("<br>");
    }

  const addButtons = document.querySelectorAll(".add-to-cart");
  addButtons.forEach(btn => {
    btn.onclick = function() {
      const item = {
        name: btn.dataset.name,
        price: parseInt(btn.dataset.price),
        img: btn.dataset.img,
        qty: 1
      };
      
      let cart = JSON.parse(localStorage.getItem("cart")) || [];
      
      const existing = cart.find(i => i.name === item.name);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push(item);
      }
      
      localStorage.setItem("cart", JSON.stringify(cart));
      updateCartBar();
       };
  });

  updateCartBar();
});
