const LOCAL_URL = './productos.json';

export const fetchProducts = async () => {
    try {
        const response = await fetch(LOCAL_URL);
        if (!response.ok) throw new Error('Error al cargar productos');
        return await response.json();
    } catch (error) {
        console.error('Error:', error);
        return [];
    }
};