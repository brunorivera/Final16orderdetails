const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

export const getOrders = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/orders`);
    if (!response.ok) {
      throw new Error('Error al obtener las órdenes');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching orders, returning mock data:", error);
    return [
      { id_key: 1, date: new Date().toISOString(), total: 123.45, status: 1 },
      { id_key: 2, date: new Date().toISOString(), total: 67.89, status: 2 },
    ];
  }
};

export const getOrderDetail = async (orderId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/order-detail/${orderId}`);
    if (!response.ok) {
      throw new Error('Error al obtener el detalle de la orden');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error fetching order detail for orderId ${orderId}, returning mock data:`, error);
    return {
      id_key: 1,
      quantity: 2,
      price: 50.00,
      order_id: orderId,
      product_id: 1,
      order: {
        id_key: orderId,
        date: new Date().toISOString(),
        total: 100.00,
        delivery_method: 1,
        status: 1,
        client_id: 1,
        bill_id: 1,
      },
      product: {
        id_key: 1,
        name: 'Mock Product',
        price: 50.00,
        stock: 10,
        category_id: 1,
        category: {
          id_key: 1,
          name: 'Mock Category',
        },
        order_details: [],
      },
    };
  }
};

export const createOrder = async (order) => {
  try {
    const response = await fetch(`${API_BASE_URL}/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(order),
    });
    if (!response.ok) {
      throw new Error('Error al crear la orden');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};
