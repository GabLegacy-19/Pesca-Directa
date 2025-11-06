
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../../services/api';
import { Product, UserRole } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { PlusCircle, Edit, Trash2, ShoppingCart } from 'lucide-react';

const ProductCard: React.FC<{ product: Product, role: UserRole, onAddToCart: (product: Product) => void }> = ({ product, role, onAddToCart }) => (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform hover:scale-105">
        <Link to={`/app/productos/${product.id}`}>
            <img src={product.foto_url} alt={product.nombre} className="w-full h-32 object-cover" />
        </Link>
        <div className="p-4">
            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${product.estado === 'Disponible' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{product.estado}</span>
            <h3 className="font-bold text-lg mt-2 text-ocean-blue">{product.nombre}</h3>
            <p className="text-sm text-gray-500">{product.especie}</p>
            <p className="text-xl font-semibold text-turquoise-light mt-2">S/ {product.precio.toFixed(2)}</p>
            <p className="text-sm text-gray-600">{product.peso_kg} kg</p>
            
            {role === UserRole.CLIENTE ? (
                <button onClick={() => onAddToCart(product)} className="mt-4 w-full bg-ocean-blue text-white font-semibold py-2 rounded-lg hover:bg-turquoise-light transition-colors flex items-center justify-center">
                    <ShoppingCart size={16} className="mr-2" />
                    Agregar
                </button>
            ) : (
                <div className="mt-4 flex space-x-2">
                    <button className="flex-1 bg-sea-foam text-ocean-blue font-semibold py-2 rounded-lg hover:bg-gray-300 transition-colors flex items-center justify-center">
                        <Edit size={16} className="mr-2" /> Editar
                    </button>
                    <button className="flex-1 bg-coral-accent text-white font-semibold py-2 rounded-lg hover:bg-opacity-90 transition-colors flex items-center justify-center">
                        <Trash2 size={16} className="mr-2" /> Borrar
                    </button>
                </div>
            )}
        </div>
    </div>
);

const ProductsScreen: React.FC = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();
    const { addToCart, cartCount } = useCart();

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            const data = await getProducts();
            if (user?.role === UserRole.PESCADOR) {
                setProducts(data.filter(p => p.pescadorId === user.id));
            } else {
                setProducts(data.filter(p => p.estado === 'Disponible'));
            }
            setLoading(false);
        };
        fetchProducts();
    }, [user]);

    const handleAddToCart = (product: Product) => {
        addToCart(product, 1);
        // Maybe show a toast notification here
    };

    return (
        <div>
            <header className="bg-white p-4 shadow-sm sticky top-0 z-10 flex justify-between items-center">
                <h1 className="text-xl font-bold text-ocean-blue">
                    {user?.role === UserRole.CLIENTE ? 'Catálogo de Productos' : 'Mis Productos'}
                </h1>
                {user?.role === UserRole.CLIENTE && (
                    <Link to="/app/carrito" className="relative">
                        <ShoppingCart className="text-ocean-blue" />
                        {cartCount > 0 && <span className="absolute -top-2 -right-2 bg-coral-accent text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">{cartCount}</span>}
                    </Link>
                )}
                 {user?.role === UserRole.PESCADOR && (
                    <button className="bg-ocean-blue text-white p-2 rounded-full shadow-lg">
                        <PlusCircle size={24} />
                    </button>
                )}
            </header>
            <main className="p-4 bg-off-white">
                {loading ? (
                    <p>Cargando productos...</p>
                ) : (
                    <div className="grid grid-cols-2 gap-4">
                        {products.map(product => (
                            <ProductCard key={product.id} product={product} role={user!.role} onAddToCart={handleAddToCart} />
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
};

export default ProductsScreen;
