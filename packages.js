// ============================
// PACKAGES JS
// ============================

function selectPackage(packageName) {
    const packageNames = {
        'bronze': 'Bronze Package - ₹50,000',
        'silver': 'Silver Package - ₹1,50,000',
        'gold': 'Gold Package - ₹3,00,000',
        'platinum': 'Platinum Package - ₹5,00,000'
    };
    
    showNotification(`${packageNames[packageName]} selected!`);
    localStorage.setItem('selectedPackage', packageName);
    
    setTimeout(() => {
        navigateTo('checkout');
    }, 1500);
}
