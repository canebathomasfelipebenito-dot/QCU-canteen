const menu = [
  { id: 1, name: "Chicken Adobo", price: 70 },
  { id: 2, name: "Tapsilog", price: 75 },
  { id: 3, name: "Sisig Rice", price: 80 },
  { id: 4, name: "Siomai Rice", price: 50 },
  { id: 5, name: "Fried Chicken Rice", price: 75 },
  { id: 6, name: "Tocilog", price: 70 },
  { id: 7, name: "Turon", price: 20 },
  { id: 8, name: "Banana Cue", price: 15 },
  { id: 9, name: "Burger", price: 45 },
  { id: 10, name: "French Fries", price: 35 },
  { id: 11, name: "Cheese Sticks", price: 25 },
  { id: 12, name: "Kwek-Kwek", price: 25 },
  { id: 13, name: "Iced Tea", price: 25 },
  { id: 14, name: "Buko Juice", price: 30 },
  { id: 15, name: "Mango Juice", price: 25 },
  { id: 16, name: "Bottled Water", price: 15 },
  { id: 17, name: "Coke", price: 20 },
];

let cart = JSON.parse(localStorage.getItem("cart")) || {};

function showQuantities(){
    for(const item of menu){
        const span = document.getElementById("qty-" + item.id);
        if (span) span.textContent = cart[item.id] || 0;
    }
}

document.addEventListener("click", function (e){
    const id = e.target.dataset.id;
    if(!id) return;

    const type = e.target.className;
    if(type === "plus") cart[id] = (cart[id] || 0)+1;
    if(type === "minus" && cart[id] > 0) cart[id] = cart[id] - 1;
    if(type === "remove" || cart[id] === 0) delete cart[id];

    localStorage.setItem("cart", JSON.stringify(cart));
    showQuantities();
    if(document.getElementById("order")) showOrder();
});

function showOrder(){
    let html = "";
    let total = 0;
    for(const item of menu){
        const qty = cart[item.id];
        if (qty){
            const subtotal = item.price * qty;
            total = total + subtotal;
            html += `<tr>
            <td>${item.name}</td>
            <td>₱${item.price.toFixed(2)}</td>
            <td>${qty}</td>
            <td>₱${subtotal.toFixed(2)}</td>
        </tr>`;
        }
    }
    document.getElementById("order").innerHTML = html;
    document.getElementById("total").textContent = "₱" + total.toFixed(2);
}
document.addEventListener("DOMContentLoaded", function(){
    showQuantities();
    if(document.getElementById("order")) showOrder();
});
