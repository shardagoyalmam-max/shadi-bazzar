// ============================
// USER DASHBOARD JS
// ============================

function switchTab(tabName) {
    // Hide all tabs
    const tabs = document.querySelectorAll('.tab-content');
    tabs.forEach(tab => tab.classList.remove('active'));
    
    // Remove active class from all buttons
    const buttons = document.querySelectorAll('.dashboard-nav-item');
    buttons.forEach(btn => btn.classList.remove('active'));
    
    // Show selected tab
    const tab = document.getElementById(tabName);
    if (tab) {
        tab.classList.add('active');
    }
    
    // Add active class to clicked button
    event.target.classList.add('active');
    
    // Load tab content
    loadTabContent(tabName);
}

function loadTabContent(tabName) {
    const cart = getCart();
    
    switch(tabName) {
        case 'bookings':
            const bookingsList = document.getElementById('bookingsList');
            if (bookingsList) {
                if (cart.length === 0) {
                    bookingsList.innerHTML = '<p style="color:#666;">No active bookings</p>';
                } else {
                    bookingsList.innerHTML = cart.map(item => `
                        <div style="background:white; padding:15px; border-radius:8px; margin-bottom:10px; border-left:4px solid #FFD700;">
                            <h4 style="color:#800020;">${item.name}</h4>
                            <p style="color:#666;">₹${item.price.toLocaleString()}</p>
                            <p style="color:#999; font-size:12px;">Status: Pending</p>
                        </div>
                    `).join('');
                }
            }
            break;
            
        case 'invoices':
            const invoicesList = document.getElementById('invoicesList');
            if (invoicesList) {
                invoicesList.innerHTML = `
                    <div style="background:white; padding:15px; border-radius:8px; margin-bottom:10px;">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                            <div>
                                <h4 style="color:#800020;">Invoice #INV-001</h4>
                                <p style="color:#666;">₹50,000 • 2025-01-15</p>
                            </div>
                            <button class="btn-secondary" onclick="showNotification('Downloading PDF...')">📄 Download</button>
                        </div>
                    </div>
                `;
            }
            break;
            
        case 'events':
            const eventsList = document.getElementById('eventsList');
            if (eventsList) {
                eventsList.innerHTML = `
                    <div style="background:white; padding:15px; border-radius:8px; margin-bottom:10px; border-top:3px solid #FFD700;">
                        <h4 style="color:#800020;">Wedding - 2025-06-15</h4>
                        <p style="color:#666;">Venue: Luxury Palace</p>
                        <p style="color:#999; font-size:12px;">123 days remaining</p>
                        <button class="btn-primary" style="width:100%; margin-top:10px;">Edit Event</button>
                    </div>
                `;
            }
            break;
            
        case 'settings':
            // Settings form is already in HTML
            break;
    }
}

function saveSettings() {
    showNotification('Settings saved successfully!');
}

document.addEventListener('DOMContentLoaded', function() {
    // Load initial content
    loadTabContent('bookings');
    
    // Set user profile
    document.getElementById('userName').textContent = 'Rajesh Kumar';
    document.getElementById('userEmail').textContent = 'rajesh@example.com';
});
