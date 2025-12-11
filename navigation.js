// ============================
// NAVIGATION JS
// ============================

// Explore button
const exploreBtn = document.querySelector('.btn-explore');
if (exploreBtn) {
    exploreBtn.addEventListener('click', () => {
        navigateTo('categories');
    });
}

// Search functionality
const searchBtn = document.querySelector('.search-btn');
if (searchBtn) {
    searchBtn.addEventListener('click', function() {
        const searchInput = document.querySelector('.search-input');
        if (searchInput && searchInput.value) {
            console.log('Searching for:', searchInput.value);
            showNotification(`Searching for "${searchInput.value}"...`);
        }
    });
}

// Profile button
const profileBtn = document.querySelector('.btn-profile');
if (profileBtn) {
    profileBtn.addEventListener('click', () => {
        navigateTo('bookings');
    });
}

// Cart button
const cartBtn = document.querySelector('.btn-cart');
if (cartBtn) {
    cartBtn.addEventListener('click', () => {
        navigateTo('cart');
    });
}
