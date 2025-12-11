// ============================
// VENDOR DASHBOARD JS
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
    loadVendorTabContent(tabName);
}

function loadVendorTabContent(tabName) {
    switch(tabName) {
        case 'orders':
            const ordersList = document.getElementById('ordersList');
            if (ordersList) {
                ordersList.innerHTML = `
                    <div style="background:white; padding:15px; border-radius:8px; margin-bottom:10px; border-left:4px solid #FFD700;">
                        <div style="display:flex; justify-content:space-between;">
                            <div>
                                <h4 style="color:#800020;">Order #ORD-001</h4>
                                <p style="color:#666;">Catering • ₹50,000</p>
                                <p style="color:#999; font-size:12px;">2025-02-14 (Pending Confirmation)</p>
                            </div>
                            <button class="btn-primary" onclick="showNotification('Order confirmed!')">Accept</button>
                        </div>
                    </div>
                `;
            }
            break;
            
        case 'payments':
            document.getElementById('totalEarnings').textContent = '₹3,50,000';
            document.getElementById('pendingAmount').textContent = '₹1,20,000';
            
            const paymentsList = document.getElementById('paymentsList');
            if (paymentsList) {
                paymentsList.innerHTML = `
                    <tr style="background:#f9f9f9;">
                        <td>ORD-001</td>
                        <td>₹50,000</td>
                        <td><span style="color:green; font-weight:bold;">Completed</span></td>
                        <td>2025-01-15</td>
                    </tr>
                `;
            }
            break;
            
        case 'analytics':
            document.getElementById('totalBookings').textContent = '47';
            document.getElementById('avgRating').textContent = '4.8';
            document.getElementById('profileViews').textContent = '1,250';
            document.getElementById('conversionRate').textContent = '18%';
            break;
    }
}

function addPackage() {
    showNotification('Add package feature coming soon!');
}

document.addEventListener('DOMContentLoaded', function() {
    // Load initial content
    loadVendorTabContent('orders');
    
    // Set vendor profile
    document.getElementById('vendorName').textContent = 'Delhi Catering Co';
    document.getElementById('vendorCategory').textContent = 'Catering Services';
});
