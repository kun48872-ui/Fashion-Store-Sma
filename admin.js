import { initialProducts, categoryNames } from './data.js';
import { updateCartUI } from './cart.js';

// ===== STATE =====
let products = [...initialProducts];
let nextId = products.length + 1;

// ===== RENDER PRODUCTS =====
export function renderProducts(filter = 'all') {
    const grid = document.getElementById('productGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    const filtered = filter === 'all' 
        ? products 
        : products.filter(p => p.category === filter);
    
    if (filtered.length === 0) {
        grid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #999; padding: 40px;">
            ကုန်ပစ္စည်းမရှိပါ။
        </p>`;
        return;
    }
    
    filtered.forEach(p => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${p.img}" alt="${p.name}" loading="lazy">
            <span class="category-tag">${categoryNames[p.category] || p.category}</span>
            <h3>${p.name}</h3>
            <div class="price">${p.price}</div>
            <button class="add-btn" onclick="window.addToCart(${p.id})">🛒 ထည့်မည်</button>
        `;
        grid.appendChild(card);
    });
}

// ===== RENDER ADMIN LIST =====
export function renderAdminList() {
    const container = document.getElementById('adminProductList');
    if (!container) return;
    
    container.innerHTML = '';
    
    if (products.length === 0) {
        container.innerHTML = `<p style="color: #999; padding: 20px;">ကုန်ပစ္စည်းမရှိပါ။</p>`;
        return;
    }
    
    products.forEach(p => {
        const item = document.createElement('div');
        item.className = 'admin-list-item';
        item.innerHTML = `
            <div class="item-info">
                <img src="${p.img}" alt="${p.name}">
                <span class="item-name">${p.name}</span>
                <span class="item-price">${p.price}</span>
                <span style="color:#888;font-size:13px;">${categoryNames[p.category] || p.category}</span>
            </div>
            <button class="delete-btn" onclick="window.deleteProduct(${p.id})">🗑 ဖျက်မည်</button>
        `;
        container.appendChild(item);
    });
}

// ===== ADD PRODUCT =====
export function addProduct() {
    const name = document.getElementById('prodName')?.value.trim();
    const price = document.getElementById('prodPrice')?.value.trim();
    const img = document.getElementById('prodImg')?.value.trim();
    const category = document.getElementById('prodCategory')?.value || 'men';
    
    if (!name || !price) {
        alert('အမည်နှင့် ဈေးနှုန်း ထည့်ပါ။');
        return;
    }
    
    const newProduct = {
        id: nextId++,
        name,
        price,
        category,
        img: img || 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=300&h=200&fit=crop'
    };
    
    products.push(newProduct);
    renderProducts();
    renderAdminList();
    updateCartUI();
    
    // Clear form
    document.getElementById('prodName').value = '';
    document.getElementById('prodPrice').value = '';
    document.getElementById('prodImg').value = '';
    
    alert('✅ ကုန်ပစ္စည်းအသစ် ထည့်ပြီးပါပြီ။');
}

// ===== DELETE PRODUCT =====
export function deleteProduct(id) {
    if (!confirm('ဖျက်မှာ သေချာလား?')) return;
    products = products.filter(p => p.id !== id);
    renderProducts();
    renderAdminList();
}

// ===== FILTER PRODUCTS =====
export function setupFilters() {
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', function() {
            buttons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            renderProducts(this.dataset.filter);
        });
    });
}

// ===== SCROLL TO PRODUCTS =====
export function scrollToProducts() {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
}

// ===== EXPOSE TO GLOBAL (for inline onclick) =====
window.addProduct = addProduct;
window.deleteProduct = deleteProduct;
window.scrollToProducts = scrollToProducts;