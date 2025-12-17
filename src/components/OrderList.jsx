import React, { useState, useEffect } from 'react';
import { getOrders, createOrder } from '../services/orderService';
import OrderDetail from './OrderDetail';

const OrderList = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedOrderId, setSelectedOrderId] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await getOrders();
        setOrders(data);
      } catch (err) {
        setError('No se pudieron cargar las órdenes.');
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const handleCreateOrder = async () => {
    const newOrder = {
      date: new Date().toISOString(),
      total: Math.floor(Math.random() * 1000),
      delivery_method: 1,
      status: 1,
      client_id: 1,
      bill_id: 1,
    };

    try {
      const createdOrder = await createOrder(newOrder);
      setOrders([...orders, createdOrder]);
    } catch (err) {
      setError('No se pudo crear la orden.');
    }
  };

  if (loading) return <p>Cargando órdenes...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h1>Lista de Órdenes</h1>
      <button onClick={handleCreateOrder}>Crear Nueva Orden</button>
      <ul className="order-list">
        {orders.map((order) => (
          <li key={order.id_key} onClick={() => setSelectedOrderId(order.id_key)}>
            <p><strong>ID:</strong> {order.id_key}</p>
            <p><strong>Fecha:</strong> {new Date(order.date).toLocaleString()}</p>
            <p><strong>Total:</strong> ${order.total}</p>
            <p><strong>Estado:</strong> {order.status}</p>
          </li>
        ))}
      </ul>
      <div className="order-detail-container">
        {selectedOrderId ? (
          <OrderDetail orderId={selectedOrderId} />
        ) : (
          <p>Selecciona una orden para ver los detalles.</p>
        )}
      </div>
    </div>
  );
};

export default OrderList;
