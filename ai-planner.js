// ============================
// AI PLANNER JS
// ============================

const budgetBreakdown = {
    'venue': 0.25,
    'catering': 0.25,
    'decoration': 0.15,
    'photography': 0.10,
    'makeup': 0.05,
    'dj': 0.10,
    'other': 0.10
};

function calculateBudget() {
    const budget = parseInt(document.getElementById('budgetInput').value);
    const guests = parseInt(document.getElementById('guestCount').value);
    
    if (budget && guests) {
        const breakdown = document.getElementById('budgetBreakdown');
        breakdown.innerHTML = `
            <div style="background:white; padding:20px; border-radius:8px;">
                <h4 style="color:#800020; margin-bottom:15px;">Budget Breakdown for ₹${budget.toLocaleString()}</h4>
                ${Object.entries(budgetBreakdown).map(([category, percentage]) => {
                    const amount = Math.round(budget * percentage);
                    return `
                        <div style="padding:10px 0; border-bottom:1px solid #ddd; display:flex; justify-content:space-between;">
                            <span style="text-transform:capitalize; color:#666;">${category}</span>
                            <strong>₹${amount.toLocaleString()} (${(percentage*100).toFixed(0)}%)</strong>
                        </div>
                    `;
                }).join('')}
                <div style="padding:10px 0; color:#FFD700; font-weight:bold; font-size:18px; display:flex; justify-content:space-between;">
                    <span>Per Guest Cost:</span>
                    <strong>₹${Math.round(budget/guests).toLocaleString()}</strong>
                </div>
            </div>
        `;
    } else {
        showNotification('Please enter budget and guest count');
    }
}

function addGuest() {
    const guestName = document.querySelector('.guest-management input:first-of-type').value;
    const guestEmail = document.querySelector('.guest-management input:nth-of-type(2)').value;
    const guestCategory = document.querySelector('.guest-management select').value;
    
    if (guestName && guestEmail) {
        const guestList = document.getElementById('guestList');
        const guestDiv = document.createElement('div');
        guestDiv.style.cssText = 'padding:10px; background:#f9f9f9; border-radius:4px; margin-bottom:10px;';
        guestDiv.innerHTML = `
            <div style="display:flex; justify-content:space-between;">
                <div>
                    <strong>${guestName}</strong>
                    <p style="font-size:12px; color:#666;">${guestEmail} • ${guestCategory}</p>
                </div>
                <button class="btn-secondary" onclick="this.parentElement.parentElement.remove()">Remove</button>
            </div>
        `;
        guestList.appendChild(guestDiv);
        
        // Clear inputs
        document.querySelector('.guest-management input:first-of-type').value = '';
        document.querySelector('.guest-management input:nth-of-type(2)').value = '';
        
        showNotification('Guest added!');
    }
}

function sendMessage() {
    const input = document.getElementById('chatInput');
    const messages = document.getElementById('chatMessages');
    
    if (input.value.trim()) {
        // User message
        const userMsg = document.createElement('div');
        userMsg.className = 'message user-message';
        userMsg.innerHTML = `<p>${input.value}</p>`;
        messages.appendChild(userMsg);
        
        // Clear input
        const userInput = input.value;
        input.value = '';
        
        // Bot response
        setTimeout(() => {
            const botMsg = document.createElement('div');
            botMsg.className = 'message bot-message';
            botMsg.innerHTML = `<p>Thanks for your question! Our AI is processing: "${userInput}"</p>`;
            messages.appendChild(botMsg);
            messages.scrollTop = messages.scrollHeight;
        }, 500);
        
        messages.scrollTop = messages.scrollHeight;
    }
}

function getRecommendations() {
    const recommendations = document.getElementById('recommendations');
    recommendations.innerHTML = `
        <div style="background:white; padding:20px; border-radius:8px; border:2px solid #FFD700; text-align:center;">
            <h4 style="color:#800020; margin-bottom:15px;">AI-Recommended Vendors Based on Your Budget</h4>
            <p style="color:#666;">Loading personalized recommendations...</p>
        </div>
    `;
    
    setTimeout(() => {
        recommendations.innerHTML = `
            <div class="vendor-card" style="background:white; border:1px solid #FFD700; padding:15px; border-radius:8px;">
                <div style="font-size:48px;">🍽️</div>
                <h4 style="color:#800020;">Premium Catering Co</h4>
                <p style="color:#666;">Recommended for your budget</p>
                <p style="color:#FFD700;">⭐ 4.9</p>
                <button class="btn-primary" onclick="showNotification('Added to cart!')">Add to Cart</button>
            </div>
        `;
    }, 1500);
}

document.addEventListener('DOMContentLoaded', function() {
    // Add enter key support for chat
    const chatInput = document.getElementById('chatInput');
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
});
