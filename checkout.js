// ============================
// CHECKOUT JS
// ============================

function initCheckout() {
    const cart = getCart();
    const orderSummary = document.getElementById('orderSummary');
    
    if (orderSummary) {
        const subtotal = getCartTotal();
        const taxes = Math.round(subtotal * 0.18);
        const total = subtotal + taxes;
        
        orderSummary.innerHTML = `
            <div style="background:#f9f9f9; padding:15px; border-radius:8px;">
                <div style="display:flex; justify-content:space-between; padding:10px 0; border-bottom:1px solid #ddd;">
                    <span>Subtotal:</span>
                    <strong>₹${subtotal.toLocaleString()}</strong>
                </div>
                <div style="display:flex; justify-content:space-between; padding:10px 0; border-bottom:1px solid #ddd;">
                    <span>Taxes (18%):</span>
                    <strong>₹${taxes.toLocaleString()}</strong>
                </div>
                <div style="display:flex; justify-content:space-between; padding:10px 0; color:#800020; font-weight:bold; font-size:18px;">
                    <span>Total:</span>
                    <strong>₹${total.toLocaleString()}</strong>
                </div>
            </div>
        `;
    }
}

function processPayment() {
    const form = document.getElementById('addressForm');
    const date = document.getElementById('weddingDate');
    
    if (form.checkValidity() && date.value) {
        showNotification('Processing payment...');
        setTimeout(() => {
            showNotification('Payment successful! Booking confirmed.');
            setTimeout(() => {
                window.location.href = 'user-dashboard.html';
            }, 2000);
        }, 2000);
    } else {
        showNotification('Please fill all required fields');
    }
}

function generatePDF() {
    showNotification('Generating PDF invoice...');
    setTimeout(() => {
        showNotification('Invoice downloaded!');
    }, 1000);
}

document.addEventListener('DOMContentLoaded', initCheckout);
