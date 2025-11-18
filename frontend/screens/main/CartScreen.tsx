import React from 'react';
import { useCart } from '../../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowLeft, ShoppingCart, CheckCircle } from 'lucide-react';
import { createOrder } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const CartScreen: React.FC = () => {
    const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
    const navigate = useNavigate();
    const { user } = useAuth();

    const handleCheckout = async () => {
        if (!user) {
            alert('Debes iniciar sesión para realizar un pedido.');
            navigate('/login');
            return;
        }
        
        try {
            await createOrder(user.id, cart, cartTotal);
            alert('¡Pedido realizado con éxito!');
            clearCart();
            navigate('/app/pedidos');
        } catch (error) {
            console.error('Error al crear pedido:', error);
            alert('Error al realizar el pedido. Intenta de nuevo.');
        }
    };

    return (
        <div className="flex flex-col h-screen bg-[#121C21]">
            {/* Header */}
            <header className="bg-[#1A2B33] p-4 shadow-lg sticky top-0 z-10 flex items-center border-b border-[#243D47]">
                <button 
                    onClick={() => navigate(-1)} 
                    className="mr-4 p-2 hover:bg-[#243D47] rounded-lg transition-colors"
                >
                    <ArrowLeft className="text-white" size={24} />
                </button>
                <h1 className="text-xl font-bold text-white">Mi Carrito</h1>
            </header>

            {/* Main content */}
            <main className="flex-grow p-4 overflow-y-auto pb-32">
                {cart.length === 0 ? (
                    <div className="text-center py-20">
                        <div className="bg-[#1A2B33] rounded-full p-8 w-32 h-32 mx-auto mb-6 border border-[#243D47]">
                            <ShoppingCart size={64} className="text-[#91B8C9]" />
                        </div>
                        <h2 className="text-2xl font-bold text-white mb-2">
                            Tu carrito está vacío
                        </h2>
                        <p className="text-[#91B8C9] mb-6">
                            Agrega productos frescos para empezar.
                        </p>
                        <Link 
                            to="/app/productos" 
                            className="inline-block bg-[#91B8C9] hover:bg-[#7aa4b5] text-[#121C21] font-bold py-3 px-8 rounded-lg transition-colors"
                        >
                            Ir a Productos
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {cart.map(item => (
                            <div 
                                key={item.product.id} 
                                className="bg-[#1A2B33] p-4 rounded-xl shadow-lg flex items-center border border-[#243D47]"
                            >
                                {/* Imagen del producto */}
                                <div className="relative w-24 h-24 rounded-lg overflow-hidden mr-4 flex-shrink-0">
                                    <img 
                                        src={item.product.foto_url} 
                                        alt={item.product.nombre} 
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                {/* Información del producto */}
                                <div className="flex-grow">
                                    <h3 className="font-bold text-white text-lg mb-1">
                                        {item.product.nombre}
                                    </h3>
                                    <p className="text-sm text-[#91B8C9] mb-1">
                                        {item.product.especie}
                                    </p>
                                    <p className="text-base font-semibold text-white mb-2">
                                        S/ {item.product.precio.toFixed(2)} / kg
                                    </p>

                                    {/* Controles de cantidad */}
                                    <div className="flex items-center gap-3 bg-[#243D47] rounded-lg p-1.5 w-fit">
                                        <button 
                                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)} 
                                            className="bg-[#1A2B33] hover:bg-[#91B8C9] hover:text-[#121C21] transition-colors p-1.5 rounded-md"
                                        >
                                            <Minus size={14} className="text-white" />
                                        </button>
                                        <span className="text-lg font-bold w-8 text-center text-white">
                                            {item.quantity}
                                        </span>
                                        <button 
                                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)} 
                                            className="bg-[#1A2B33] hover:bg-[#91B8C9] hover:text-[#121C21] transition-colors p-1.5 rounded-md"
                                        >
                                            <Plus size={14} className="text-white" />
                                        </button>
                                    </div>

                                    {/* Subtotal */}
                                    <p className="text-sm text-[#91B8C9] mt-2">
                                        Subtotal: <span className="text-white font-semibold">
                                            S/ {(item.product.precio * item.quantity).toFixed(2)}
                                        </span>
                                    </p>
                                </div>

                                {/* Botón eliminar */}
                                <button 
                                    onClick={() => removeFromCart(item.product.id)} 
                                    className="p-2 hover:bg-red-500/20 rounded-lg transition-colors group ml-2"
                                    title="Eliminar del carrito"
                                >
                                    <Trash2 size={20} className="text-[#91B8C9] group-hover:text-red-400" />
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </main>
            
            {/* Footer con total y botón de pago */}
            {cart.length > 0 && (
                <footer className="bg-[#1A2B33] p-4 border-t border-[#243D47] sticky bottom-16 z-10">
                    <div className="flex justify-between items-center mb-4">
                        <div>
                            <p className="text-sm text-[#91B8C9] mb-1">Total del carrito</p>
                            <p className="text-3xl font-bold text-white">
                                S/ {cartTotal.toFixed(2)}
                            </p>
                        </div>
                        <div className="text-right">
                            <p className="text-xs text-[#91B8C9]">
                                {cart.reduce((acc, item) => acc + item.quantity, 0)} producto(s)
                            </p>
                        </div>
                    </div>
                    <button 
                        onClick={handleCheckout} 
                        className="w-full bg-[#91B8C9] hover:bg-[#7aa4b5] text-[#121C21] font-bold py-3.5 rounded-xl flex items-center justify-center text-base transition-colors shadow-lg"
                    >
                        <CheckCircle className="mr-2" size={20} /> 
                        Realizar Pedido
                    </button>
                </footer>
            )}
        </div>
    );
};

export default CartScreen;