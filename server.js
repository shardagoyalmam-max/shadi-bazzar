const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// API Routes (Placeholder for future features)

// Get all vendors
app.get('/api/vendors', (req, res) => {
    const vendors = [
        { id: 1, name: 'Delhi Catering Co', category: 'Catering', rating: 4.8, price: 50000 },
        { id: 2, name: 'Golden Decor Studio', category: 'Decoration', rating: 4.9, price: 40000 },
        { id: 3, name: 'DJ Max', category: 'DJ & Music', rating: 4.7, price: 30000 },
    ];
    res.json(vendors);
});

// Get vendor by ID
app.get('/api/vendors/:id', (req, res) => {
    res.json({ id: req.params.id, name: 'Vendor Name', category: 'Category' });
});

// Create booking
app.post('/api/bookings', (req, res) => {
    res.json({ success: true, message: 'Booking created', bookingId: '12345' });
});

// Get user dashboard data
app.get('/api/user/dashboard', (req, res) => {
    res.json({
        user: { name: 'Rajesh Kumar', email: 'rajesh@example.com' },
        bookings: [],
        wishlist: []
    });
});

// Payment processing
app.post('/api/payments', (req, res) => {
    res.json({ success: true, message: 'Payment processed', transactionId: 'TXN123' });
});

// Error handling
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Server error' });
});

// Start server
app.listen(PORT, () => {
    console.log(`
    ========================================
    🎉 ShaadiBazaar Server is running!
    ========================================
    
    📍 Local:       http://localhost:${PORT}
    📍 Network:     http://<your-ip>:${PORT}
    
    ✨ Features:
    - ✓ All Pages (Home, Categories, Dashboard)
    - ✓ AI Planner
    - ✓ User & Vendor Dashboards
    - ✓ Admin Portal
    - ✓ Responsive Design (Mobile-first)
    - ✓ Interactive Navigation
    - ✓ Cart & Checkout
    
    🎨 Theme:
    - Primary: Mehrun (#800020)
    - Accent: Gold (#FFD700)
    - Glass: Dark with transparency
    
    📱 Responsive: Yes (mobile, tablet, desktop)
    
    ========================================
    Press Ctrl+C to stop the server
    ========================================
    `);
});
