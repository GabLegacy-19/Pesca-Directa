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
        // Fix: Check for user and pass required arguments to createOrder.
        if (!user) {
            alert('Debes iniciar sesión para realizar un pedido.');
            navigate('/login');
            return;
        }
        // In a real app, this would likely navigate to a payment screen.
        // For now, we simulate creating an order and then clearing the cart.
        await createOrder(user.id, cart, cartTotal);
        alert('¡Pedido realizado con éxito!');
        clearCart();
        navigate('/app/pedidos');
    };

    return (
        <div className="flex flex-col h-full bg-off-white">
            <header className="bg-white p-4 shadow-sm sticky top-0 z-10 flex items-center">
                <button onClick={() => navigate(-1)} className="mr-4">
                    <ArrowLeft className="text-ocean-blue" />
                </button>
                <h1 className="text-xl font-bold text-ocean-blue">Mi Carrito</h1>
            </header>

            <main className="flex-grow p-4 overflow-y-auto">
                {cart.length === 0 ? (
                    <div className="text-center py-20">
                        <ShoppingCart size={64} className="mx-auto text-gray-300" />
                        <h2 className="mt-4 text-xl font-semibold text-gray-700">Tu carrito está vacío</h2>
                        <p className="text-gray-500 mt-2">Agrega productos frescos para empezar.</p>
                        <Link to="/app/productos" className="mt-6 inline-block bg-ocean-blue text-white font-bold py-2 px-6 rounded-lg hover:bg-turquoise-light transition-colors">
                            Ir a Productos
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {cart.map(item => (
                            <div key={item.product.id} className="bg-white p-3 rounded-lg shadow flex items-center">
                                <img src={item.product.foto_url} alt={item.product.nombre} className="w-20 h-20 rounded-md object-cover mr-4" />
                                <div className="flex-grow">
                                    <h3 className="font-bold text-ocean-blue">{item.product.nombre}</h3>
                                    <p className="text-sm text-gray-500">S/ {item.product.precio.toFixed(2)}</p>
                                    <div className="flex items-center mt-2">
                                        <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="bg-sea-foam p-1 rounded-full"><Minus size={14} /></button>
                                        <span className="text-md font-bold w-8 text-center">{item.quantity}</span>
                                        <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="bg-sea-foam p-1 rounded-full"><Plus size={14} /></button>
                                    </div>
                                </div>
                                <button onClick={() => removeFromCart(item.product.id)} className="text-gray-400 hover:text-coral-accent">
                                    <Trash2 size={20} />
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </main>
            
            {cart.length > 0 && (
                <footer className="bg-white p-4 border-t sticky bottom-16">
                    <div className="flex justify-between items-center mb-4">
                        <span className="text-lg font-semibold text-gray-700">Total:</span>
                        <span className="text-2xl font-bold text-ocean-blue">S/ {cartTotal.toFixed(2)}</span>
                    </div>
                    <button onClick={handleCheckout} className="w-full bg-ocean-blue text-white font-bold py-3 rounded-lg flex items-center justify-center text-lg hover:bg-turquoise-light transition-colors">
                       <CheckCircle className="mr-2" /> Realizar Pedido
                    </button>
                </footer>
            )}
        </div>
    );
};

export default CartScreen;