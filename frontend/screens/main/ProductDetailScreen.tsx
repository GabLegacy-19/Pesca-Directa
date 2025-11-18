import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductById, getReviewsForProduct } from '../../services/api';
import { Product, Review } from '../../types';
import { useCart } from '../../context/CartContext';
import { ArrowLeft, Star, ShoppingCart, MessageSquare, Plus, Minus, Weight, Calendar } from 'lucide-react';

const ProductDetailScreen: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [product, setProduct] = useState<Product | null>(null);
    const [reviews, setReviews] = useState<Review[]>([]);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const { addToCart } = useCart();

    useEffect(() => {
        const fetchData = async () => {
            if (!id) return;
            setLoading(true);
            const productData = await getProductById(id);
            if (productData) {
                setProduct(productData);
                const reviewsData = await getReviewsForProduct(id);
                setReviews(reviewsData);
            }
            setLoading(false);
        };
        fetchData();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen bg-[#121C21] flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#91B8C9]"></div>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="min-h-screen bg-[#121C21] flex items-center justify-center">
                <p className="text-white text-lg">Producto no encontrado</p>
            </div>
        );
    }

    const handleAddToCart = () => {
        addToCart(product, quantity);
        navigate('/app/productos');
    };

    const averageRating = reviews.length > 0 
        ? (reviews.reduce((acc, r) => acc + r.calificacion, 0) / reviews.length).toFixed(1)
        : '0.0';

    return (
        <div className="min-h-screen bg-[#121C21] pb-24">
            {/* Header con imagen */}
            <header className="relative">
                <img 
                    src={product.foto_url} 
                    alt={product.nombre} 
                    className="w-full h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-[#121C21]" />
                
                {/* Botón de retroceso */}
                <button 
                    onClick={() => navigate(-1)} 
                    className="absolute top-4 left-4 bg-[#1A2B33]/80 backdrop-blur-sm p-2.5 rounded-full shadow-lg hover:bg-[#243D47] transition-colors border border-[#243D47]"
                >
                    <ArrowLeft className="text-white" size={20} />
                </button>

                {/* Badge de estado */}
                <div className="absolute top-4 right-4">
                    <span className={`text-xs font-semibold px-3 py-1.5 rounded-full ${
                        product.estado === 'Disponible' 
                            ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                            : 'bg-red-500/20 text-red-400 border border-red-500/30'
                    }`}>
                        {product.estado}
                    </span>
                </div>
            </header>

            {/* Contenido principal */}
            <main className="px-4 -mt-8">
                {/* Card de información del producto */}
                <div className="bg-[#1A2B33] rounded-2xl shadow-2xl p-6 border border-[#243D47]">
                    <h1 className="text-3xl font-bold text-white mb-2">
                        {product.nombre}
                    </h1>
                    <p className="text-[#91B8C9] font-medium text-lg mb-4">
                        {product.especie}
                    </p>

                    {/* Precio */}
                    <div className="bg-[#243D47] rounded-xl p-4 mb-4">
                        <p className="text-[#91B8C9] text-sm mb-1">Precio por kg</p>
                        <p className="text-4xl font-bold text-white">
                            S/ {product.precio.toFixed(2)}
                        </p>
                    </div>

                    {/* Información adicional */}
                    <div className="grid grid-cols-2 gap-3 mb-4">
                        <div className="bg-[#243D47] rounded-lg p-3 flex items-center gap-2">
                            <Weight size={20} className="text-[#91B8C9]" />
                            <div>
                                <p className="text-xs text-[#91B8C9]">Peso</p>
                                <p className="text-white font-semibold">{product.peso_kg} kg</p>
                            </div>
                        </div>
                        <div className="bg-[#243D47] rounded-lg p-3 flex items-center gap-2">
                            <Calendar size={20} className="text-[#91B8C9]" />
                            <div>
                                <p className="text-xs text-[#91B8C9]">Publicado</p>
                                <p className="text-white font-semibold text-sm">
                                    {new Date(product.fecha_publicacion).toLocaleDateString('es-PE', {
                                        day: '2-digit',
                                        month: 'short'
                                    })}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Descripción */}
                    <div className="border-t border-[#243D47] pt-4 mb-4">
                        <h3 className="text-white font-semibold mb-2">Descripción</h3>
                        <p className="text-[#91B8C9] leading-relaxed">
                            {product.descripcion}
                        </p>
                    </div>

                    {/* Vendedor */}
                    <div className="border-t border-[#243D47] pt-4">
                        <p className="text-sm text-[#91B8C9]">
                            Vendido por: <span className="text-white font-semibold">{product.pescadorNombre}</span>
                        </p>
                    </div>
                </div>

                {/* Control de cantidad */}
                <div className="bg-[#1A2B33] rounded-2xl shadow-lg p-5 mt-4 border border-[#243D47]">
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="font-bold text-lg text-white mb-1">Cantidad</p>
                            <p className="text-sm text-[#91B8C9]">Total: S/ {(product.precio * quantity).toFixed(2)}</p>
                        </div>
                        <div className="flex items-center space-x-3 bg-[#243D47] rounded-xl p-2">
                            <button 
                                onClick={() => setQuantity(q => Math.max(1, q - 1))} 
                                className="bg-[#1A2B33] hover:bg-[#91B8C9] hover:text-[#121C21] transition-colors p-2 rounded-lg"
                            >
                                <Minus size={16} className="text-white" />
                            </button>
                            <span className="text-xl font-bold w-8 text-center text-white">
                                {quantity}
                            </span>
                            <button 
                                onClick={() => setQuantity(q => q + 1)} 
                                className="bg-[#1A2B33] hover:bg-[#91B8C9] hover:text-[#121C21] transition-colors p-2 rounded-lg"
                            >
                                <Plus size={16} className="text-white" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Sección de reseñas */}
                <div className="mt-6 mb-6">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-bold text-white flex items-center">
                            <MessageSquare className="mr-2 text-[#91B8C9]" size={24} /> 
                            Reseñas
                        </h2>
                        {reviews.length > 0 && (
                            <div className="flex items-center gap-2 bg-[#1A2B33] px-3 py-1.5 rounded-full border border-[#243D47]">
                                <Star size={16} className="text-yellow-400 fill-current" />
                                <span className="text-white font-semibold">{averageRating}</span>
                                <span className="text-[#91B8C9] text-sm">({reviews.length})</span>
                            </div>
                        )}
                    </div>

                    {reviews.length > 0 ? (
                        <div className="space-y-3">
                            {reviews.map(review => (
                                <div 
                                    key={review.id} 
                                    className="bg-[#1A2B33] p-4 rounded-xl border border-[#243D47]"
                                >
                                    <div className="flex justify-between items-start mb-2">
                                        <p className="font-bold text-white">{review.clienteNombre}</p>
                                        <div className="flex items-center gap-1">
                                            {[...Array(5)].map((_, i) => (
                                                <Star 
                                                    key={i} 
                                                    size={14} 
                                                    className={i < review.calificacion 
                                                        ? 'text-yellow-400 fill-current' 
                                                        : 'text-[#243D47]'
                                                    } 
                                                />
                                            ))}
                                        </div>
                                    </div>
                                    <p className="text-[#91B8C9] text-sm leading-relaxed">
                                        {review.comentario}
                                    </p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="bg-[#1A2B33] p-6 rounded-xl text-center border border-[#243D47]">
                            <MessageSquare size={40} className="text-[#243D47] mx-auto mb-2" />
                            <p className="text-[#91B8C9]">Aún no hay reseñas para este producto</p>
                        </div>
                    )}
                </div>
            </main>

            {/* Botón fijo de agregar al carrito - CORREGIDO */}
            <div>
                <button 
                    onClick={handleAddToCart} 
                    className="w-full max-w-md mx-auto bg-[#91B8C9] hover:bg-[#7aa4b5]  font-bold py-3 rounded-xl flex items-center justify-center text-base transition-colors shadow-lg"
                >
                    <ShoppingCart className="mr-2" size={20} /> 
                    Agregar al Carrito
                </button>
            </div>
        </div>
    );
};

export default ProductDetailScreen;
