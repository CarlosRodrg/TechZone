import { appState, addToCart, setFilters, getCartTotal, getCartQuantity } from './store.js';

const container = document.getElementById('app-container');
const cartCountEl = document.getElementById('cart-count');
const cartTotalEl = document.getElementById('cart-total');
const searchInput = document.getElementById('search-input');
const categorySelect = document.getElementById('category-filter');

const categoryNames = {
    all: 'Todos',
    Gamer: 'Gamer',
    Productividad: 'Productividad',
    Oficina: 'Oficina',
    Audio: 'Audio',
    TV: 'TV',
    Almacenamiento: 'Almacenamiento',
    Accesorios: 'Accesorios',
    Wearables: 'Wearables'
};

export const renderProducts = () => {
    container.innerHTML = '';
    if (appState.filteredProducts.length === 0) {
        container.innerHTML = '<p>No se encontraron productos.</p>';
        return;
    }

    const html = appState.filteredProducts.map(product => {
        const { id, title, price, image, description } = product;
        return `
            <article class="product-card">
                <img src="${image}" alt="${title}" loading="lazy">
                <h3>${title}</h3>
                <p>${description.substring(0, 50)}...</p>
                <p class="price">$${price}</p>
                <button class="btn btn-add" data-id="${id}">Agregar al Carrito</button>
            </article>
        `;
    }).join('');
    container.innerHTML = html;
};

export const updateHeader = () => {
    cartCountEl.innerText = getCartQuantity();
    cartTotalEl.innerText = getCartTotal().toFixed(2);
};

export const initEventListeners = () => {
    // Llenar selector de categorías
    const categories = appState.products.length > 0 
        ? ['all', ...new Set(appState.products.map(p => p.category))]
        : ['all'];
    
    categorySelect.innerHTML = categories.map(cat => 
        `<option value="${cat}">${categoryNames[cat] || cat}</option>`
    ).join('');

    // Event Delegation para botones "Agregar"
    container.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-add')) {
            const id = Number(e.target.dataset.id);
            const product = appState.products.find(p => p.id === id);
            if (product) {
                addToCart(product);
                updateHeader();
                e.target.innerText = '¡Agregado! ✅';
                e.target.disabled = true;
                e.target.style.background = '#16a34a';
            }
        }
    });

    // Filtros
    categorySelect.addEventListener('change', (e) => {
        setFilters(e.target.value, searchInput.value);
        renderProducts();
    });

    searchInput.addEventListener('input', (e) => {
        setFilters(categorySelect.value, e.target.value);
        renderProducts();
    });
};