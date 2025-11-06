
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductById, getReviewsForProduct } from '../../services/api';
import { Product, Review } from '../../types';
import { useCart } from '../../context/CartContext';
import { ArrowLeft, Star, ShoppingCart, MessageSquare, Plus, Minus } from 'lucide-react';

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

    if (loading) return <div className="p-4 text-center">Cargando...</div>;
    if (!product) return <div className="p-4 text-center">Producto no encontrado.</div>;

    const handleAddToCart = () => {
        addToCart(product, quantity);
        navigate('/app/productos');
    };

    return (
        <div className="bg-off-white min-h-full">
            <header className="relative">
                <img src={product.foto_url} alt={product.nombre} className="w-full h-64 object-cover" />
                <button onClick={() => navigate(-1)} className="absolute top-4 left-4 bg-white/70 p-2 rounded-full shadow-md">
                    <ArrowLeft className="text-ocean-blue" />
                </button>
            </header>

            <main className="p-4 -mt-8 bg-off-white rounded-t-2xl relative">
                <div className="bg-white p-6 rounded-xl shadow-lg">
                    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${product.estado === 'Disponible' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{product.estado}</span>
                    <h1 className="text-3xl font-bold text-ocean-blue mt-2">{product.nombre}</h1>
                    <p className="text-gray-500 font-medium">{product.especie}</p>
                    <p className="text-3xl font-bold text-turquoise-light my-4">S/ {product.precio.toFixed(2)}</p>
                    <p className="text-gray-700">{product.descripcion}</p>
                    <p className="text-sm text-gray-500 mt-2">Vendido por: <strong>{product.pescadorNombre}</strong></p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-lg mt-4 flex justify-between items-center">
                    <p className="font-bold text-lg text-ocean-blue">Cantidad</p>
                    <div className="flex items-center space-x-4">
                        <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="bg-sea-foam p-2 rounded-full"><Minus size={16} /></button>
                        <span className="text-xl font-bold w-8 text-center">{quantity}</span>
                        <button onClick={() => setQuantity(q => q + 1)} className="bg-sea-foam p-2 rounded-full"><Plus size={16} /></button>
                    </div>
                </div>

                <div className="my-6">
                    <h2 className="text-xl font-bold text-ocean-blue mb-3 flex items-center"><MessageSquare className="mr-2" /> Reseñas</h2>
                    {reviews.length > 0 ? (
                        <div className="space-y-4">
                            {reviews.map(review => (
                                <div key={review.id} className="bg-white p-4 rounded-lg shadow">
                                    <div className="flex justify-between items-center">
                                        <p className="font-bold">{review.clienteNombre}</p>
                                        <div className="flex items-center">
                                            {[...Array(review.calificacion)].map((_, i) => <Star key={i} size={16} className="text-yellow-400 fill-current" />)}
                                            {[...Array(5 - review.calificacion)].map((_, i) => <Star key={i} size={16} className="text-gray-300" />)}
                                        </div>
                                    </div>
                                    <p className="text-gray-600 mt-2">{review.comentario}</p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="bg-white p-4 rounded-lg shadow text-center text-gray-500">Aún no hay reseñas para este producto.</p>
                    )}
                </div>

            </main>
             <div className="p-4 bg-white border-t sticky bottom-16">
                 <button onClick={handleAddToCart} className="w-full bg-ocean-blue text-white font-bold py-3 rounded-lg flex items-center justify-center text-lg hover:bg-turquoise-light transition-colors">
                     <ShoppingCart className="mr-2" /> Agregar al Carrito
                 </button>
             </div>
        </div>
    );
};

export default ProductDetailScreen;
