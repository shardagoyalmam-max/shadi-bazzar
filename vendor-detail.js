// ============================
// VENDOR DETAIL JS
// ============================

const vendorData = {
    1: {
        name: 'Delhi Catering Co',
        rating: 4.8,
        reviews: 150,
        description: 'Premium catering service with 20 years of experience',
        packages: [
            { name: 'Basic', price: 50000, items: '50 Guests, Veg & Non-Veg' },
            { name: 'Premium', price: 80000, items: '100 Guests, Multi-Cuisine' },
            { name: 'Luxury', price: 150000, items: '200 Guests, Premium Setup' }
        ]
    },
    2: {
        name: 'Golden Decor Studio',
        rating: 4.9,
        reviews: 200,
        description: 'Award-winning decoration services for weddings',
        packages: [
            { name: 'Elegant', price: 40000, items: 'Venue Decoration' },
            { name: 'Royal', price: 75000, items: 'Full Wedding Decoration' }
        ]
    }
};

function loadVendorDetail() {
    const vendorId = localStorage.getItem('selectedVendor') || '1';
    const vendor = vendorData[vendorId];
    
    if (vendor) {
        // Update vendor info
        document.getElementById('vendorName').textContent = vendor.name;
        document.getElementById('vendorDescription').textContent = vendor.description;
        
        // Update packages
        const packageGrid = document.getElementById('packagesGrid');
        if (packageGrid) {
            packageGrid.innerHTML = vendor.packages.map(pkg => `
                <div class="package-card" style="background:white; border:1px solid #ddd; padding:20px; border-radius:8px;">
                    <h4 style="color:#800020; margin-bottom:10px;">${pkg.name}</h4>
                    <p style="color:#FFD700; font-size:20px; font-weight:bold;">₹${pkg.price.toLocaleString()}</p>
                    <p style="color:#666; margin:15px 0;">${pkg.items}</p>
                    <button class="btn-primary" onclick="addToCart(${vendorId})" style="width:100%;">Add to Cart</button>
                </div>
            `).join('');
        }
        
        // Sample reviews
        const reviewsList = document.getElementById('reviewsList');
        if (reviewsList) {
            reviewsList.innerHTML = `
                <div style="padding:15px; background:#f9f9f9; border-radius:8px; margin-bottom:10px;">
                    <div style="color:#FFD700;">⭐⭐⭐⭐⭐</div>
                    <p style="font-weight:bold;">Excellent service!</p>
                    <p style="color:#666;">Amazing experience, highly recommended</p>
                    <p style="font-size:12px; color:#999;">- Rajesh Kumar</p>
                </div>
            `;
        }
    }
}

function checkAvailability() {
    const dateInput = document.getElementById('availabilityDate');
    if (dateInput && dateInput.value) {
        document.getElementById('availabilityStatus').textContent = `✓ Available on ${dateInput.value}`;
        showNotification('Vendor is available on this date!');
    }
}

document.addEventListener('DOMContentLoaded', loadVendorDetail);
