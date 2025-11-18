import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getProducts } from '../../services/api';
import { Product, UserRole } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { Search, ShoppingCart, Menu } from 'lucide-react';

const ProductsScreen: React.FC = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string>('todos');
    const { user } = useAuth();
    const { addToCart, cartCount } = useCart();
    const navigate = useNavigate();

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
    };

    const filteredProducts = products.filter(product => {
        const matchesSearch = product.nombre.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            product.especie.toLowerCase().includes(searchQuery.toLowerCase());
        
        if (selectedCategory === 'todos') return matchesSearch;
        if (selectedCategory === 'marinos') return matchesSearch && ['Corvina', 'Lenguado', 'Mero', 'Bonito', 'Chita', 'Jurel', 'Caballa', 'Cojinova', 'Pejerrey', 'Perico', 'Tollo', 'Pampanito'].includes(product.especie);
        if (selectedCategory === 'mariscos') return matchesSearch && ['Langostino', 'Camarón', 'Cangrejo', 'Langosta'].includes(product.especie);
        if (selectedCategory === 'moluscos') return matchesSearch && ['Pulpo', 'Calamar', 'Concha', 'Almeja', 'Mejillón', 'Ostra'].includes(product.especie);
        
        return matchesSearch;
    });

    return (
        <div className="min-h-screen bg-[#121C21]">
            {/* Header */}
            <header className="bg-[#1A2B33] text-white p-4 sticky top-0 z-10 border-b border-[#243D47]">
                <div className="flex items-center justify-between mb-4">
                    <button className="p-2 hover:bg-[#243D47] rounded-lg transition-colors">
                        <Menu size={24} />
                    </button>
                    <h1 className="text-xl font-bold">PescaDirecta</h1>
                    <Link to="/app/carrito" className="relative p-2 hover:bg-[#243D47] rounded-lg transition-colors">
                        <ShoppingCart size={24} />
                        {cartCount > 0 && (
                            <span className="absolute top-0 right-0 bg-[#91B8C9] text-[#121C21] text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                                {cartCount}
                            </span>
                        )}
                    </Link>
                </div>

                {/* Search Bar */}
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#91B8C9]" size={20} />
                    <input
                        type="text"
                        placeholder="Buscar pescados..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-[#243D47] text-white pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#91B8C9] border border-[#243D47]"
                    />
                </div>
            </header>

            <main className="pb-20">
                {/* Category Pills */}
                <div className="px-4 pt-6 pb-4">
                    <h2 className="text-white text-xl font-bold mb-4">Explora Nuestros Pescados</h2>
                    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                        <button
                            onClick={() => setSelectedCategory('todos')}
                            className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                                selectedCategory === 'todos'
                                    ? 'bg-white text-[#121C21]'
                                    : 'bg-[#1A2B33] text-white border border-[#243D47]'
                            }`}
                        >
                            Todos
                        </button>
                        <button
                            onClick={() => setSelectedCategory('marinos')}
                            className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                                selectedCategory === 'marinos'
                                    ? 'bg-white text-[#121C21]'
                                    : 'bg-[#1A2B33] text-white border border-[#243D47]'
                            }`}
                        >
                            Pescados Marinos
                        </button>
                        <button
                            onClick={() => setSelectedCategory('mariscos')}
                            className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                                selectedCategory === 'mariscos'
                                    ? 'bg-white text-[#121C21]'
                                    : 'bg-[#1A2B33] text-white border border-[#243D47]'
                            }`}
                        >
                            Mariscos
                        </button>
                        <button
                            onClick={() => setSelectedCategory('moluscos')}
                            className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                                selectedCategory === 'moluscos'
                                    ? 'bg-white text-[#121C21]'
                                    : 'bg-[#1A2B33] text-white border border-[#243D47]'
                            }`}
                        >
                            Moluscos
                        </button>
                    </div>
                </div>

                {/* Recommendations Section */}
                <div className="px-4">
                    <h3 className="text-white text-lg font-bold mb-4">Recomendaciones</h3>
                    
                    {loading ? (
                        <div className="flex justify-center items-center py-20">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#91B8C9]"></div>
                        </div>
                    ) : filteredProducts.length === 0 ? (
                        <div className="text-center py-20">
                            <p className="text-[#91B8C9] text-lg">No se encontraron productos</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {filteredProducts.map((product) => (
                                <div
                                    key={product.id}
                                    className="bg-[#1A2B33] rounded-2xl overflow-hidden shadow-lg border border-[#243D47]"
                                >
                                    <div 
                                        onClick={() => navigate(`/app/productos/${product.id}`)}
                                        className="cursor-pointer"
                                    >
                                        <div className="relative h-64">
                                            <img
                                                src={product.foto_url}
                                                alt={product.nombre}
                                                className="w-full h-full object-cover"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                        </div>
                                    </div>

                                    <div className="p-4">
                                        <h4 className="text-white text-xl font-bold mb-1">
                                            {product.nombre}
                                        </h4>
                                        <p className="text-[#91B8C9] text-sm mb-2">
                                            Precio: S/ {product.precio.toFixed(2)} | Peso: {product.peso_kg} kg
                                        </p>
                                        <p className="text-[#91B8C9] text-sm mb-4">
                                            Tipo de Especie: {product.especie}
                                        </p>

                                        <button
                                            onClick={() => handleAddToCart(product)}
                                            className="w-full bg-[#91B8C9] hover:bg-[#7aa4b5] text-[#121C21] font-semibold py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
                                        >
                                            <ShoppingCart size={20} />
                                            Añadir al Carrito
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default ProductsScreen;
