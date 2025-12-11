// ============================
// CART JS
// ============================

function displayCart() {
    const cartItems = document.getElementById('cartItems');
    const cart = getCart();
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
    } else {
        cartItems.innerHTML = cart.map((item, index) => `
            <div style="background:white; border:1px solid #ddd; padding:15px; margin-bottom:10px; border-radius:8px; display:flex; justify-content:space-between; align-items:center;">
                <div>
                    <h4 style="color:#800020;">${item.name}</h4>
                    <p style="color:#666;">${item.category}</p>
                    <p style="color:#FFD700; font-weight:bold;">₹${item.price.toLocaleString()}</p>
                </div>
                <button class="btn-secondary" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `).join('');
    }
    
    updateCartSummary();
}

function updateCartSummary() {
    const cart = getCart();
    const subtotal = getCartTotal();
    const taxes = Math.round(subtotal * 0.18);
    const total = subtotal + taxes;
    
    document.getElementById('subtotal').textContent = '₹' + subtotal.toLocaleString();
    document.getElementById('taxes').textContent = '₹' + taxes.toLocaleString();
    document.getElementById('total').textContent = '₹' + total.toLocaleString();
}

document.addEventListener('DOMContentLoaded', displayCart);
