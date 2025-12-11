// ============================
// CATEGORIES JS
// ============================

const allVendors = [
    { id: 1, name: 'Delhi Catering Co', category: 'Catering', rating: 4.8, price: 50000, image: '🍽️', availability: true },
    { id: 2, name: 'Golden Decor Studio', category: 'Decoration', rating: 4.9, price: 40000, image: '🎨', availability: true },
    { id: 3, name: 'DJ Max', category: 'DJ & Music', rating: 4.7, price: 30000, image: '🎵', availability: false },
    { id: 4, name: 'Pro Photography', category: 'Photography', rating: 4.9, price: 60000, image: '📸', availability: true },
    { id: 5, name: 'Luxury Venue', category: 'Venue', rating: 4.8, price: 200000, image: '🏰', availability: true },
    { id: 6, name: 'Makeup Magic', category: 'Makeup & Hair', rating: 4.9, price: 25000, image: '💄', availability: true },
    { id: 7, name: 'Jewel Kings', category: 'Jewellery', rating: 4.6, price: 150000, image: '💎', availability: true },
    { id: 8, name: 'Royal Transport', category: 'Transport', rating: 4.7, price: 15000, image: '🚗', availability: true },
];

function displayVendors(vendorsToDisplay = allVendors) {
    const grid = document.getElementById('categoriesGrid');
    if (grid) {
        grid.innerHTML = vendorsToDisplay.map(vendor => `
            <div class="vendor-card" style="background:white; border:1px solid #ddd; border-radius:8px; padding:15px; cursor:pointer;">
                <div style="font-size:48px; margin-bottom:10px;">${vendor.image}</div>
                <h4 style="color:#800020;">${vendor.name}</h4>
                <p style="color:#666;">${vendor.category}</p>
                <div style="color:#FFD700; margin:10px 0;">⭐ ${vendor.rating}</div>
                <p style="font-weight:bold; color:#800020;">₹${vendor.price.toLocaleString()}</p>
                <p style="font-size:12px; color:#666;">${vendor.availability ? '✓ Available' : '✗ Not Available'}</p>
                <button class="btn-primary" onclick="viewVendorDetail(${vendor.id})" style="width:100%; margin-top:10px;">View Details</button>
            </div>
        `).join('');
    }
}

// Filter functionality
function applyFilters() {
    let filtered = allVendors;
    
    // Price filter
    const priceSlider = document.querySelector('.filter-slider');
    if (priceSlider) {
        const maxPrice = parseInt(priceSlider.value);
        filtered = filtered.filter(v => v.price <= maxPrice);
    }
    
    // Rating filter
    const ratingSelect = document.querySelectorAll('.filter-select')[2];
    if (ratingSelect && ratingSelect.value !== 'All Ratings') {
        const minRating = parseFloat(ratingSelect.value);
        filtered = filtered.filter(v => v.rating >= minRating);
    }
    
    // Availability filter
    const availSelect = document.querySelectorAll('.filter-select')[3];
    if (availSelect && availSelect.value === 'Available Soon') {
        filtered = filtered.filter(v => v.availability);
    }
    
    displayVendors(filtered);
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    displayVendors();
    
    // Add filter listeners
    document.querySelectorAll('.filter-slider, .filter-select').forEach(element => {
        element.addEventListener('change', applyFilters);
    });
});
