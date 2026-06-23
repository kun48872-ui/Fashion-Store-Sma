// ===== CART STATE =====
let cartItems = [];
let cartCount = 0;

// ===== ADD TO CART =====
export function addToCart(productId) {
    cartItems.push(productId);
    cartCount++;
    updateCartUI();
    showNotification('ကုန်ပစ္စည်း ခြင်းတောင်းထဲ ထည့်ပြီးပါပြီ။ ✅');
}

// ===== REMOVE FROM CART =====
export function removeFromCart(productId) {
    const index = cartItems.indexOf(productId);
    if (index > -1) {
        cartItems.splice(index, 1);
        cartCount--;
        updateCartUI();
    }
}

// ===== UPDATE UI =====
export function updateCartUI() {
    const cartCountEl = document.getElementById('cartCount');
    if (cartCountEl) {
        cartCountEl.textContent = cartCount;
    }
}

// ===== GET CART TOTAL =====
export function getCartTotal(products) {
    let total = 0;
    cartItems.forEach(id => {
        const product = products.find(p => p.id === id);
        if (product) {
            const priceNum = parseInt(product.price.replace(/[^0-9]/g, ''));
            total += priceNum;
        }
    });
    return total;
}

// ===== NOTIFICATION =====
function showNotification(message) {
    const notif = document.createElement('div');
    notif.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: #1a1a1a;
        color: white;
        padding: 16px 30px;
        border-radius: 12px;
        font-weight: 600;
        z-index: 999;
        box-shadow: 0 8px 30px rgba(0,0,0,0.2);
        animation: slideUp 0.4s ease;
    `;
    notif.textContent = message;
    document.body.appendChild(notif);
    
    setTimeout(() => {
        notif.style.opacity = '0';
        notif.style.transition = '0.3s';
        setTimeout(() => notif.remove(), 300);
    }, 2500);
}

// Add animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideUp {
        from { transform: translateY(50px); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
    }
`;
document.head.appendChild(style);