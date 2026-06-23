import { renderProducts, renderAdminList, setupFilters } from './admin.js';
import { addToCart } from './cart.js';

// ===== INITIALIZE =====
document.addEventListener('DOMContentLoaded', function() {
    // Render products
    renderProducts('all');
    
    // Render admin list
    renderAdminList();
    
    // Setup filter buttons
    setupFilters();
    
    // Expose addToCart globally
    window.addToCart = addToCart;
    
    console.log('🛍️ Glamour Fashion Store loaded successfully!');
});

// ===== CART COUNT DISPLAY =====
// Cart count is updated via cart.js