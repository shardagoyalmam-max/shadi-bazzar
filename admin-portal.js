// ============================
// ADMIN PORTAL JS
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
    loadAdminTabContent(tabName);
}

function loadAdminTabContent(tabName) {
    switch(tabName) {
        case 'dashboard':
            document.getElementById('totalUsers').textContent = '12,456';
            document.getElementById('totalVendors').textContent = '1,234';
            document.getElementById('totalOrders').textContent = '45,678';
            document.getElementById('totalRevenue').textContent = '₹5,67,89,000';
            break;
            
        case 'vendors':
            const vendorsList = document.getElementById('vendorsList');
            if (vendorsList) {
                vendorsList.innerHTML = `
                    <tr style="background:#f9f9f9;">
                        <td>V-001</td>
                        <td>Delhi Catering Co</td>
                        <td>Catering</td>
                        <td><span style="color:green; font-weight:bold;">Verified</span></td>
                        <td>4.8</td>
                        <td><button class="btn-secondary" onclick="showNotification('Vendor details updated')">Edit</button></td>
                    </tr>
                `;
            }
            break;
            
        case 'orders':
            const ordersList = document.getElementById('ordersList');
            if (ordersList) {
                ordersList.innerHTML = `
                    <tr style="background:#f9f9f9;">
                        <td>ORD-001</td>
                        <td>Rajesh Kumar</td>
                        <td>₹50,000</td>
                        <td><span style="color:orange; font-weight:bold;">Pending</span></td>
                        <td>2025-01-15</td>
                        <td><button class="btn-secondary" onclick="showNotification('Order updated')">View</button></td>
                    </tr>
                `;
            }
            break;
    }
}

function addVendor() {
    showNotification('Add vendor form opening...');
}

function generateReport(type) {
    showNotification(`Generating ${type} report...`);
}

function saveAdminSettings() {
    showNotification('Admin settings saved!');
}

document.addEventListener('DOMContentLoaded', function() {
    // Load initial dashboard
    loadAdminTabContent('dashboard');
});
