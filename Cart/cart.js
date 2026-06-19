document.addEventListener("DOMContentLoaded", () => {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let cartContainer = document.querySelector("#cart-items");
  let totalEl = document.querySelector("#total");

  // If elements don't exist on this page, stop
  if (!cartContainer || !totalEl) return;

  // Show empty cart message
  if (cart.length === 0) {
    cartContainer.innerHTML = "<p style='text-align:center; font-size:18px; padding:40px;'>Your cart is empty</p>";
    totalEl.textContent = "R 0";
    return;
  }

  let html = "";
  let total = 0;

  cart.forEach(item => {
    // Clean price to remove R, spaces, etc
    let price = parseInt(String(item.price).replace(/[^0-9]/g, "")) || 0;
    let qty = parseInt(item.qty) || 1;
    let subtotal = price * qty;
    total += subtotal;

    html += `
      <div style="display:flex; align-items:center; gap:20px; margin-bottom:20px; border-bottom:1px solid #eee; padding-bottom:15px;">
        <img src="${item.img}" alt="${item.name}" style="width:120px; height:auto; border-radius:8px;">
        <div style="flex:1;">
          <h4 style="color:#8B0000; margin:0; font-weight:600; font-size:18px;">${item.name}</h4>
          <p style="color:#333; margin:5px 0 0 0; font-size:16px;">R${price}</p>
        </div>
        <div style="display:flex; align-items:center; gap:10px;">
          <button onclick="updateQty('${item.name}', 'decrease')" style="padding:4px 10px; border:1px solid #ccc; background:#fff; cursor:pointer;">-</button>
          <span style="min-width:20px; text-align:center;">${qty}</span>
          <button onclick="updateQty('${item.name}', 'increase')" style="padding:4px 10px; border:1px solid #ccc; background:#fff; cursor:pointer;">+</button>
           </div>
      </div>
    `;
  });

  cartContainer.innerHTML = html;
  
  // Style the total
  totalEl.textContent = `R ${total}`;
  totalEl.style.textAlign = "right";
  totalEl.style.fontSize = "20px";
  totalEl.style.fontWeight = "bold";
  totalEl.style.marginTop = "20px";
  totalEl.style.color = "#000";
});

// Increase/decrease quantity
function updateQty(name, action) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let item = cart.find(i => i.name === name);
  if (!item) return;

  if (action === "increase") {
    item.qty += 1;
  } else if (action === "decrease") {
    item.qty -= 1;
    if (item.qty <= 0) {
      cart = cart.filter(i => i.name !== name);
    }
  }
  
  localStorage.setItem("cart", JSON.stringify(cart));
  location.reload();
}