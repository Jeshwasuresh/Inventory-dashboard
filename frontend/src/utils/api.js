import axios from 'axios';

const api = axios.create({
    // We proxy /api in development through Vite, so no base domain needed
    baseURL: '/api'
});

export const fetchItems = async () => {
    const response = await api.get('/items');
    return response.data;
};

export const searchItems = async (query) => {
    const response = await api.get(`/items/search?q=${encodeURIComponent(query)}`);
    return response.data;
};

export const updateItemQuantity = async (id, quantity) => {
    const response = await api.put(`/items/${id}/update`, { quantity });
    return response.data;
};

export const updateItemLocation = async (id, locationData) => {
    const response = await api.put(`/items/${id}/location`, locationData);
    return response.data;
};

export const addItem = async (itemData) => {
    const response = await api.post('/items', itemData);
    return response.data;
};

export const deleteItem = async (id) => {
    const response = await api.delete(`/items/${id}`);
    return response.data;
};

// --- AMAZON API ACTIONS ---

export const fetchAmazonPurchases = async () => {
    const response = await api.get('/amazon');
    return response.data;
};

export const addAmazonPurchase = async (formData) => {
    // formData here is expected to be a native FormData object so files are passed cleanly
    const response = await api.post('/amazon', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
};

export const updateAmazonPurchase = async (id, formData) => {
    const response = await api.put(`/amazon/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
};

export const deleteAmazonPurchase = async (id) => {
    const response = await api.delete(`/amazon/${id}`);
    return response.data;
};

// --- PO API ACTIONS ---

export const fetchPOPurchases = async () => {
    const response = await api.get('/po');
    return response.data;
};

export const addPOPurchase = async (formData) => {
    const response = await api.post('/po', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
};

export const updatePOPurchase = async (id, formData) => {
    const response = await api.put(`/po/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
};

export const deletePOPurchase = async (id) => {
    const response = await api.delete(`/po/${id}`);
    return response.data;
};

// --- CASH PURCHASE API ACTIONS ---

export const fetchCashPurchases = async () => {
    const response = await api.get('/cash');
    return response.data;
};

export const addCashPurchase = async (formData) => {
    const response = await api.post('/cash', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
};

export const updateCashPurchase = async (id, formData) => {
    const response = await api.put(`/cash/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
};

export const deleteCashPurchase = async (id) => {
    const response = await api.delete(`/cash/${id}`);
    return response.data;
};

// --- QUICK QUANTITY UPDATE ---

export const updateAmazonQuantity = async (id, current_quantity) => {
    const response = await api.put(`/amazon/${id}/quantity`, { current_quantity });
    return response.data;
};

export const updatePOQuantity = async (id, current_quantity) => {
    const response = await api.put(`/po/${id}/quantity`, { current_quantity });
    return response.data;
};

export const updateCashQuantity = async (id, current_quantity) => {
    const response = await api.put(`/cash/${id}/quantity`, { current_quantity });
    return response.data;
};

export default api;
