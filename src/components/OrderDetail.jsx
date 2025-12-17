import React, { useState, useEffect } from 'react';
import { getOrderDetail } from '../services/orderService';
import '../styles/OrderDetail.css';

const OrderDetail = ({ orderId }) => {
  const [orderDetail, setOrderDetail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrderDetail = async () => {
      try {
        setLoading(true);
        const data = await getOrderDetail(orderId);
        setOrderDetail(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    if (orderId) {
      fetchOrderDetail();
    } else {
      setOrderDetail(null);
      setLoading(false);
    }
  }, [orderId]);

  if (!orderId) {
    return null;
  }

  if (loading) {
    return <div>Cargando detalle de la orden...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (!orderDetail) {
    return <div>Selecciona una orden para ver los detalles.</div>;
  }

  return (
    <div className="order-detail">
      <h3>Detalles de la Orden</h3>
      <p><strong>ID de Orden:</strong> {orderDetail.order.id_key}</p>
      <p><strong>Fecha:</strong> {new Date(orderDetail.order.date).toLocaleDateString()}</p>
      <p><strong>Total:</strong> ${orderDetail.order.total}</p>
      <p><strong>Producto:</strong> {orderDetail.product.name}</p>
      <p><strong>Cantidad:</strong> {orderDetail.quantity}</p>
      <p><strong>Precio Unitario:</strong> ${orderDetail.price}</p>
    </div>
  );
};

export default OrderDetail;
