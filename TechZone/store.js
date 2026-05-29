import { fetchProducts } from './data.js';

export const appState = {
    products: [],
    filteredProducts: [],
    cart: [],
    activeFilter: 'all',
    searchTerm: ''
};

export const initializeStore = async () => {
    const data = await fetchProducts();
    appState.products = data;
    appState.filteredProducts = data;
};

export const addToCart = (product) => {
    const existingItem = appState.cart.find(item => item.id === product.id);
    if (existingItem) {
        appState.cart = appState.cart.map(item => 
            item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
    } else {
        appState.cart = [...appState.cart, { ...product, quantity: 1 }];
    }
    updateFilteredList();
};

export const removeFromCart = (productId) => {
    appState.cart = appState.cart.filter(item => item.id !== productId);
    updateFilteredList();
};

export const setFilters = (category, search) => {
    appState.activeFilter = category;
    appState.searchTerm = search;
    updateFilteredList();
};

const updateFilteredList = () => {
    const lowerSearch = appState.searchTerm.toLowerCase();
    appState.filteredProducts = appState.products.filter(product => {
        const { title, description, category } = product;
        const matchesSearch = (title.toLowerCase() + ' ' + description.toLowerCase()).includes(lowerSearch);
        const matchesCategory = appState.activeFilter === 'all' || category === appState.activeFilter;
        return matchesSearch && matchesCategory;
    });
};

export const getCartTotal = () => {
    return appState.cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
};

export const getCartQuantity = () => {
    return appState.cart.reduce((acc, item) => acc + item.quantity, 0);
};

export const getCategories = () => {
    const cats = [...new Set(appState.products.map(p => p.category))];
    return ['all', ...cats];
};