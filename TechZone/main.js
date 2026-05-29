import { initializeStore, appState } from './store.js';
import { renderProducts, updateHeader, initEventListeners } from './ui.js';

// Función asíncrona IIFE para iniciar la app
(async () => {
    console.log('Inicializando TechZone SPA...');
    
    await initializeStore();
    
    initEventListeners();
    
    renderProducts();
    updateHeader();
    
    console.log('Estado inicial:', appState);
})();