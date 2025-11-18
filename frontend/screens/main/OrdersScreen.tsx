import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getOrdersForUser } from '../../services/api';
import { Order, OrderStatus, UserRole } from '../../types';
import { Calendar, Hash, DollarSign, Package, Trash2, X } from 'lucide-react';

const getStatusColor = (status: OrderStatus) => {
    switch (status) {
        case OrderStatus.ENTREGADO: return 'bg-green-500/20 text-green-400 border-green-500/30';
        case OrderStatus.EN_CAMINO: return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
        case OrderStatus.PENDIENTE: return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
        case OrderStatus.CANCELADO: return 'bg-red-500/20 text-red-400 border-red-500/30';
        default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
}

const getStatusText = (status: OrderStatus) => {
    switch (status) {
        case OrderStatus.ENTREGADO: return 'Entregado';
        case OrderStatus.EN_CAMINO: return 'En Camino';
        case OrderStatus.PENDIENTE: return 'Pendiente';
        case OrderStatus.CANCELADO: return 'Cancelado';
        default: return status;
    }
}

interface OrderCardProps {
    order: Order;
    onDelete: (orderId: string) => void;
}

const OrderCard: React.FC<OrderCardProps> = ({ order, onDelete }) => {
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

    const handleDeleteClick = () => {
        setShowDeleteConfirm(true);
    };

    const handleConfirmDelete = () => {
        onDelete(order.id);
        setShowDeleteConfirm(false);
    };

    const handleCancelDelete = () => {
        setShowDeleteConfirm(false);
    };

    return (
        <div className="bg-[#1A2B33] rounded-xl shadow-lg overflow-hidden border border-[#243D47]">
            <div className="p-4">
                <div className="flex justify-between items-start mb-3">
                    <div>
                        <div className="flex items-center text-sm text-[#91B8C9] mb-1">
                            <Hash size={14} className="mr-1" /> Pedido #{order.id}
                        </div>
                        <div className="flex items-center text-xs text-[#91B8C9]">
                            <Calendar size={12} className="mr-1" /> {new Date(order.fecha).toLocaleDateString('es-PE', {
                                day: '2-digit',
                                month: 'short',
                                year: 'numeric'
                            })}
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className={`text-xs font-semibold px-3 py-1.5 rounded-full border ${getStatusColor(order.estado)}`}>
                            {getStatusText(order.estado)}
                        </span>
                        <button
                            onClick={handleDeleteClick}
                            className="p-2 hover:bg-red-500/20 rounded-lg transition-colors group"
                            title="Eliminar pedido"
                        >
                            <Trash2 size={18} className="text-[#91B8C9] group-hover:text-red-400" />
                        </button>
                    </div>
                </div>

                <div className="border-t border-[#243D47] my-3"></div>

                <div className="space-y-2">
                    {order.items.map(item => (
                        <div key={item.productoId} className="flex justify-between text-sm">
                            <span className="text-white">
                                {item.nombre} <span className="text-[#91B8C9]">x {item.cantidad}</span>
                            </span>
                            <span className="text-white font-medium">
                                S/ {(item.precio * item.cantidad).toFixed(2)}
                            </span>
                        </div>
                    ))}
                </div>

                <div className="border-t border-[#243D47] my-3"></div>

                <div className="flex justify-end items-center">
                    <DollarSign size={18} className="text-[#91B8C9] mr-1"/>
                    <span className="font-bold text-xl text-white">
                        Total: <span className="text-[#91B8C9]">S/ {order.total.toFixed(2)}</span>
                    </span>
                </div>
            </div>

            {/* Modal de confirmación */}
            {showDeleteConfirm && (
                <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
                    <div className="bg-[#1A2B33] rounded-xl p-6 max-w-sm w-full border border-[#243D47] shadow-2xl">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-bold text-white">Confirmar eliminación</h3>
                            <button
                                onClick={handleCancelDelete}
                                className="p-1 hover:bg-[#243D47] rounded transition-colors"
                            >
                                <X size={20} className="text-[#91B8C9]" />
                            </button>
                        </div>
                        
                        <p className="text-[#91B8C9] mb-6">
                            ¿Estás seguro de que deseas eliminar el pedido #{order.id}? Esta acción no se puede deshacer.
                        </p>
                        
                        <div className="flex gap-3">
                            <button
                                onClick={handleCancelDelete}
                                className="flex-1 bg-[#243D47] text-white py-2.5 rounded-lg font-medium hover:bg-[#2a4a56] transition-colors"
                            >
                                Cancelar
                            </button>
                            <button
                                onClick={handleConfirmDelete}
                                className="flex-1 bg-red-500 text-white py-2.5 rounded-lg font-medium hover:bg-red-600 transition-colors"
                            >
                                Eliminar
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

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

    const handleDeleteOrder = async (orderId: string) => {
        try {
            // Aquí iría la llamada al backend para eliminar
            // await deleteOrder(orderId);
            
            // Por ahora solo removemos del estado local
            setOrders(prevOrders => prevOrders.filter(order => order.id !== orderId));
            
            // Podrías mostrar un toast de éxito aquí
            console.log(`Pedido ${orderId} eliminado`);
        } catch (error) {
            console.error('Error al eliminar pedido:', error);
            // Mostrar mensaje de error
        }
    };

    const title = user?.role === UserRole.CLIENTE ? 'Mis Pedidos' : 'Pedidos Recibidos';

    return (
        <div className="min-h-screen bg-[#121C21]">
            <header className="bg-[#1A2B33] p-4 shadow-lg sticky top-0 z-10 border-b border-[#243D47]">
                <h1 className="text-2xl font-bold text-white text-center">{title}</h1>
            </header>
            
            <main className="p-4 pb-20">
                {loading ? (
                    <div className="flex justify-center items-center py-20">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#91B8C9]"></div>
                    </div>
                ) : orders.length > 0 ? (
                    <div className="space-y-4">
                        {orders.map(order => (
                            <OrderCard 
                                key={order.id} 
                                order={order} 
                                onDelete={handleDeleteOrder}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20">
                        <div className="bg-[#1A2B33] rounded-full p-6 w-24 h-24 mx-auto mb-4 border border-[#243D47]">
                            <Package size={48} className="text-[#91B8C9]"/>
                        </div>
                        <h3 className="text-xl font-semibold text-white mb-2">
                            No hay pedidos
                        </h3>
                        <p className="text-[#91B8C9]">
                            {user?.role === UserRole.CLIENTE 
                                ? 'Aún no has realizado ningún pedido' 
                                : 'No has recibido pedidos todavía'}
                        </p>
                    </div>
                )}
            </main>
        </div>
    );
};

export default OrdersScreen;
