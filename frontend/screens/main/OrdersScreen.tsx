
import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getOrdersForUser } from '../../services/api';
import { Order, OrderStatus, UserRole } from '../../types';
import { Calendar, Hash, DollarSign, Package } from 'lucide-react';

const getStatusColor = (status: OrderStatus) => {
    switch (status) {
        case OrderStatus.ENTREGADO: return 'bg-green-100 text-green-800';
        case OrderStatus.EN_CAMINO: return 'bg-blue-100 text-blue-800';
        case OrderStatus.PENDIENTE: return 'bg-yellow-100 text-yellow-800';
        case OrderStatus.CANCELADO: return 'bg-red-100 text-red-800';
        default: return 'bg-gray-100 text-gray-800';
    }
}

const OrderCard: React.FC<{ order: Order }> = ({ order }) => (
    <div className="bg-white rounded-lg shadow-md p-4">
        <div className="flex justify-between items-start">
            <div>
                <div className="flex items-center text-sm text-gray-500">
                    <Hash size={14} className="mr-1" /> Pedido #{order.id}
                </div>
                <div className="flex items-center text-sm text-gray-500 mt-1">
                    <Calendar size={14} className="mr-1" /> {new Date(order.fecha).toLocaleDateString()}
                </div>
            </div>
            <span className={`text-xs font-bold px-3 py-1 rounded-full ${getStatusColor(order.estado)}`}>
                {order.estado}
            </span>
        </div>
        <div className="border-t my-3"></div>
        <div>
            {order.items.map(item => (
                <div key={item.productoId} className="flex justify-between text-sm text-gray-700 mb-1">
                    <span>{item.nombre} x {item.cantidad}</span>
                    <span>S/ {(item.precio * item.cantidad).toFixed(2)}</span>
                </div>
            ))}
        </div>
        <div className="border-t my-3"></div>
        <div className="flex justify-end items-center">
             <DollarSign size={16} className="text-ocean-blue mr-1"/>
            <span className="font-bold text-lg text-ocean-blue">Total: S/ {order.total.toFixed(2)}</span>
        </div>
    </div>
);


const OrdersScreen: React.FC = () => {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();

    useEffect(() => {
        const fetchOrders = async () => {
            if (!user) return;
            setLoading(true);
            const data = await getOrdersForUser(user.id, user.role);
            setOrders(data);
            setLoading(false);
        };
        fetchOrders();
    }, [user]);

    const title = user?.role === UserRole.CLIENTE ? 'Mis Pedidos' : 'Pedidos Recibidos';

    return (
        <div>
            <header className="bg-white p-4 shadow-sm sticky top-0 z-10">
                <h1 className="text-xl font-bold text-ocean-blue text-center">{title}</h1>
            </header>
            <main className="p-4 bg-off-white min-h-screen">
                {loading ? (
                    <p>Cargando pedidos...</p>
                ) : orders.length > 0 ? (
                    <div className="space-y-4">
                        {orders.map(order => <OrderCard key={order.id} order={order} />)}
                    </div>
                ) : (
                    <div className="text-center py-10">
                        <Package size={48} className="mx-auto text-gray-400"/>
                        <p className="mt-4 text-gray-600">No se encontraron pedidos.</p>
                    </div>
                )}
            </main>
        </div>
    );
};

export default OrdersScreen;
