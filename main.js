// ============================
// MAIN JAVASCRIPT FILE
// ShaadiBazaar Main Functions
// ============================

// Sample Data
const vendors = [
    { id: 1, name: 'Delhi Catering Co', category: 'Catering', rating: 4.8, price: 50000, image: '🍽️' },
    { id: 2, name: 'Golden Decor Studio', category: 'Decoration', rating: 4.9, price: 40000, image: '🎨' },
    { id: 3, name: 'DJ Max', category: 'DJ & Music', rating: 4.7, price: 30000, image: '🎵' },
    { id: 4, name: 'Pro Photography', category: 'Photography', rating: 4.9, price: 60000, image: '📸' },
    { id: 5, name: 'Luxury Venue', category: 'Venue', rating: 4.8, price: 200000, image: '🏰' },
    { id: 6, name: 'Makeup Magic', category: 'Makeup & Hair', rating: 4.9, price: 25000, image: '💄' }
];

const categories = [
    { name: 'Tent & Decor', icon: '⛺' },
    { name: 'Catering', icon: '🍽️' },
    { name: 'Venue', icon: '🏰' },
    { name: 'Decoration', icon: '🎨' },
    { name: 'DJ & Music', icon: '🎵' },
    { name: 'Makeup & Hair', icon: '💄' },
    { name: 'Photography', icon: '📸' },
    { name: 'Jewellery', icon: '💎' },
    { name: 'Transport', icon: '🚗' },
    { name: 'Staff', icon: '👔' },
    { name: 'Add-ons', icon: '✨' }
];

let cart = [];
let selectedDate = null;

// Initialize featured vendors on home page
function initializeFeaturedVendors() {
    const featured = document.getElementById('featuredVendors');
    if (featured) {
        featured.innerHTML = vendors.map(vendor => `
            <div class="vendor-card">
                <div class="vendor-image">${vendor.image}</div>
                <h4>${vendor.name}</h4>
                <p class="category">${vendor.category}</p>
                <div class="rating">⭐ ${vendor.rating}</div>
                <p class="price">₹${vendor.price}</p>
                <button class="btn-primary" onclick="viewVendorDetail(${vendor.id})">View Details</button>
                <button class="btn-secondary" onclick="addToCart(${vendor.id})">Add to Cart</button>
            </div>
        `).join('');
    }
}

// Navigation
function navigateTo(page) {
    const pages = {
        'categories': 'pages/categories.html',
        'packages': 'pages/packages.html',
        'ai-planner': 'pages/ai-planner.html',
        'bookings': 'pages/user-dashboard.html',
        'help': 'pages/contact.html',
        'payment': 'pages/checkout.html',
        'cart': 'pages/cart.html',
        'checkout': 'pages/checkout.html'
    };
    
    if (pages[page]) {
        window.location.href = pages[page];
    }
}

function goHome() {
    window.location.href = 'index.html';
}

// Cart Functions
function addToCart(vendorId) {
    const vendor = vendors.find(v => v.id === vendorId);
    if (vendor) {
        cart.push(vendor);
        updateCartCount();
        showNotification(`${vendor.name} added to cart!`);
    }
}

function removeFromCart(vendorId) {
    cart = cart.filter(item => item.id !== vendorId);
    updateCartCount();
}

function updateCartCount() {
    const cartBtn = document.querySelector('.btn-cart');
    if (cartBtn) {
        cartBtn.textContent = `🛒 Cart (${cart.length})`;
    }
}

// Vendor Detail Page
function viewVendorDetail(vendorId) {
    localStorage.setItem('selectedVendor', vendorId);
    navigateTo('vendor-detail');
}

// Modal Functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('show');
        modal.style.display = 'flex';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('show');
        modal.style.display = 'none';
    }
}

// Date Picker
function setWeddingDate() {
    const dateInput = document.getElementById('weddingDate');
    if (dateInput && dateInput.value) {
        selectedDate = dateInput.value;
        localStorage.setItem('weddingDate', selectedDate);
        showNotification(`Wedding date set to ${selectedDate}`);
        closeModal('datePickerModal');
    }
}

// Tab Switching (Dashboard)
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
}

// Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #800020;
        color: white;
        padding: 15px 20px;
        border-radius: 4px;
        z-index: 9999;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(400px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(400px); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Wishlist
function toggleWishlist() {
    const btn = event.target;
    btn.classList.toggle('active');
    if (btn.classList.contains('active')) {
        btn.style.color = '#800020';
        showNotification('Added to wishlist!');
    } else {
        btn.style.color = '';
        showNotification('Removed from wishlist!');
    }
}

// Chat
function openChat() {
    showNotification('Opening chat with vendor...');
}

// Call
function openCall() {
    showNotification('Initiating call...');
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Inject app shell (header + bottom nav + post-login bar)
    injectAppShell();

    initializeFeaturedVendors();
    updateCartCount();
    setupEventListeners();
});

// Event Listeners
function setupEventListeners() {
    // Close modal when clicking outside
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal(this.id);
            }
        });
    });
    
    // Date picker modal
    const dateBtn = document.querySelector('.btn-date-picker');
    if (dateBtn) {
        dateBtn.addEventListener('click', () => openModal('datePickerModal'));
    }
    
    // Login modal
    const loginBtn = document.querySelector('.btn-login');
    if (loginBtn) {
        loginBtn.addEventListener('click', () => openModal('loginModal'));
    }
}

// ============================
// APP SHELL INJECTION
// Adds a Swiggy-like header, bottom navigation and post-login bar across pages
// ============================
function injectAppShell() {
    if (document.querySelector('.app-shell')) return; // already injected

    // Header HTML
    const header = document.createElement('header');
    header.className = 'app-header app-shell';
    header.innerHTML = `
        <div class="app-header-inner">
            <div class="app-left">
                <div class="logo" onclick="goHome()">
                    <h1>ShaadiBazaar</h1>
                </div>
            </div>
            <div class="app-center">
                <input class="app-search" id="appSearch" type="search" placeholder="Search vendors, services or items" />
            </div>
            <div class="app-right">
                <button class="btn-date-picker" title="Pick date">📅</button>
                <button class="btn-cart" title="Cart">🛒 Cart (0)</button>
                <button class="btn-login" title="Login">Login</button>
            </div>
        </div>
        <div class="post-login-bar" id="postLoginBar" aria-hidden="true">
            <div class="post-login-inner">
                <div class="delivery-info">Delivering to <span id="deliveryAddress">Select location</span></div>
                <button class="btn-secondary" id="changeLocationBtn">Change</button>
            </div>
        </div>
    `;

    // Bottom nav HTML
    const bottomNav = document.createElement('nav');
    bottomNav.className = 'bottom-nav app-shell';
    bottomNav.innerHTML = `
        <button class="bottom-item" data-action="home">🏠<span>Home</span></button>
        <button class="bottom-item" data-action="categories">📂<span>Categories</span></button>
        <button class="bottom-item" data-action="orders">📦<span>Orders</span></button>
        <button class="bottom-item" data-action="cart">🛒<span>Cart</span></button>
        <button class="bottom-item" data-action="profile">🙍<span>Profile</span></button>
    `;

    // Insert header at top of body
    document.body.insertBefore(header, document.body.firstChild);

    // Insert bottom nav at end of body
    document.body.appendChild(bottomNav);

    // Wire up search: store query and go to categories
    const appSearch = document.getElementById('appSearch');
    if (appSearch) {
        appSearch.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                localStorage.setItem('searchQuery', appSearch.value.trim());
                navigateTo('categories');
            }
        });
    }

    // Bottom nav actions
    bottomNav.querySelectorAll('.bottom-item').forEach(btn => {
        btn.addEventListener('click', function() {
            const action = this.getAttribute('data-action');
            if (action === 'home') goHome();
            else if (action === 'categories') navigateTo('categories');
            else if (action === 'orders') navigateTo('bookings');
            else if (action === 'cart') navigateTo('cart');
            else if (action === 'profile') {
                // show login if not logged in
                const logged = localStorage.getItem('userLoggedIn');
                if (logged) { navigateTo('user-dashboard'); }
                else { openModal('loginModal'); }
            }
        });
    });

    // Login button behavior: demo login toggle
    const loginBtn = header.querySelector('.btn-login');
    const cartBtn = header.querySelector('.btn-cart');
    const changeLoc = document.getElementById('changeLocationBtn');
    const deliveryAddress = document.getElementById('deliveryAddress');

    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            // Temporary demo login: toggle
            const logged = localStorage.getItem('userLoggedIn');
            if (logged) {
                localStorage.removeItem('userLoggedIn');
                loginBtn.textContent = 'Login';
                document.getElementById('postLoginBar').setAttribute('aria-hidden','true');
                showNotification('Logged out');
            } else {
                localStorage.setItem('userLoggedIn', '1');
                loginBtn.textContent = 'Account';
                document.getElementById('postLoginBar').setAttribute('aria-hidden','false');
                showNotification('Logged in (demo)');
            }
        });
    }

    if (cartBtn) {
        cartBtn.addEventListener('click', () => navigateTo('cart'));
    }

    if (changeLoc) {
        changeLoc.addEventListener('click', () => openModal('locationModal'));
    }

    // Update cart count when cart changes
    const origUpdate = updateCartCount;
    updateCartCount = function() {
        origUpdate();
        const cbtn = document.querySelector('.app-header .btn-cart');
        if (cbtn) cbtn.textContent = `🛒 Cart (${cart.length})`;
    };

    // Restore delivery address if set
    const addr = localStorage.getItem('deliveryAddress');
    if (addr && deliveryAddress) deliveryAddress.textContent = addr;

}

// Logout
function logout() {
    localStorage.clear();
    sessionStorage.clear();
    showNotification('Logged out successfully!');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
}

// Get Cart
function getCart() {
    return cart;
}

// Get Cart Total
function getCartTotal() {
    return cart.reduce((sum, item) => sum + item.price, 0);
}
