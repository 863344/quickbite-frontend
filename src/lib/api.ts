import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://quickbite-backend-f11h.onrender.com';

// Renamed to match your page.tsx import
export const getProducts = async () => {
  try {
    const response = await axios.get(`${API_URL}/api/products`);
    return response.data;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
};

// Renamed to match your page.tsx import
export const createOrder = async (studentName: string, total: number) => {
  try {
    const response = await axios.post(`${API_URL}/api/orders`, {
      student_name: studentName,
      total: total
    });
    return response.data;
  } catch (error) {
    console.error("Error placing order:", error);
    throw error;
  }
};

// Admin Endpoints
export const getOrders = async () => {
  try {
    const response = await axios.get(`${API_URL}/api/orders`);
    return response.data;
  } catch (error) {
    console.error("Error fetching orders:", error);
    return [];
  }
};

export const updateOrderStatus = async (id: string, status: string) => {
  try {
    const response = await axios.put(`${API_URL}/api/orders/${id}`, { status });
    return response.data;
  } catch (error) {
    console.error("Error updating order:", error);
    throw error;
  }
};