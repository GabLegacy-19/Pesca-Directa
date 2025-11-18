import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Fish, ChefHat, Waves, Shell, Anchor } from 'lucide-react';

interface Recipe {
  id: string;
  nombre: string;
  imagen: string;
  tipo: string;
}

interface Category {
  id: string;
  nombre: string;
  imagen: string;
  icon: React.ReactNode;
}

const HomeScreen: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [availableStock, setAvailableStock] = useState('15 kg');

  // Recetas sugeridas
  const recipes: Recipe[] = [
    {
      id: '1',
      nombre: 'Ceviche Clásico',
      imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1Ngh4pAdrsXx48DmI9RwPFlX_C1Xyj7Vyuw&s',
      tipo: 'Corvina',
    },
    {
      id: '2',
      nombre: 'Pescado a la Parrilla',
      imagen: 'https://www.paulinacocina.net/wp-content/uploads/2025/05/pescado-asado-a-la-parrilla-1746604740.jpg',
      tipo: 'Mero',
    },
    {
      id: '3',
      nombre: 'Paella de Mariscos',
      imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOQDMuP2a-xFlgliBp5YHr0qM1TArHtNoHxA&s',
      tipo: 'Variado',
    },
  ];

  // Categorías de productos
  const categories: Category[] = [
    {
      id: '1',
      nombre: 'Pescados Marinos',
      imagen: 'https://media.istockphoto.com/id/1189904571/es/foto/vista-submarina-con-peces-de-la-escuela-de-at%C3%BAn-en-el-oc%C3%A9ano-vida-marina-en-agua-transparente.jpg?s=612x612&w=0&k=20&c=tlu6-2fxVuseaKgd41Hy-Ezlkv0pKXBKnLlxgMC-ipg=',
      icon: <Fish size={24} className="text-[#91B8C9]" />,
    },
    {
      id: '2',
      nombre: 'Mariscos',
      imagen: 'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?w=300&h=300&fit=crop',
      icon: <Shell size={24} className="text-[#91B8C9]" />,
    },
    {
      id: '3',
      nombre: 'Moluscos',
      imagen: 'https://c4.wallpaperflare.com/wallpaper/370/921/307/animales-mar-molusco-pulpo-wallpaper-preview.jpg',
      icon: <Anchor size={24} className="text-[#91B8C9]" />,
    },
  ];

  const handleRecipeClick = (recipeId: string) => {
    navigate('/app/recetas');
  };

  const handleCategoryClick = (categoryId: string) => {
    navigate('/app/productos');
  };

  return (
    <div className="min-h-screen bg-[#121C21]">
      {/* Header con saludo */}
      <div className="bg-[#121C21] text-white p-6 pb-8">
        <h1 className="text-3xl font-bold mb-1">
          ¡Hola, {user?.nombre?.split(' ')[0] || 'Ricardo'}!
        </h1>
      </div>

      <div className="px-4 -mt-4">
        {/* Banner "Directo al Mercado" */}
        <div className="bg-[#1A2B33] rounded-2xl shadow-lg overflow-hidden mb-6">
          <div className="relative h-48">
            <img
              src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=400&fit=crop"
              alt="Pescado fresco"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#121C21]/80 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <h2 className="text-white text-xl font-bold mb-1">
                Directo al Mercado
              </h2>
              <p className="text-[#91B8C9] text-sm mb-2">
                Compra pescado fresco del día
              </p>
              <div className="flex items-center gap-2 text-white text-sm">
                <Waves size={16} className="text-[#91B8C9]" />
                <span>Disponibilidad: {availableStock}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Sección "¿Qué Cocinar Hoy?" */}
        <div className="mb-6">
          <h2 className="text-xl font-bold text-white mb-3">
            ¿Qué Cocinar Hoy?
          </h2>
          
          <p className="text-[#91B8C9] text-sm mb-4">
            ¿No sabes qué preparar con tu pescado? ¡Te ayudamos!
          </p>

          <div className="grid grid-cols-3 gap-3">
            {recipes.map((recipe) => (
              <div
                key={recipe.id}
                onClick={() => handleRecipeClick(recipe.id)}
                className="bg-[#1A2B33] rounded-xl overflow-hidden cursor-pointer hover:bg-[#243D47] transition-colors"
              >
                <div className="relative h-24">
                  <img
                    src={recipe.imagen}
                    alt={recipe.nombre}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3 pb-2">
                  <h3 className="text-xs font-semibold text-white line-clamp-2 mb-1">
                    {recipe.nombre}
                  </h3>
                  <p className="text-xs text-[#91B8C9]">{recipe.tipo}</p>
                </div>
                <div className="px-3 pb-3">
                  <button className="w-full bg-[#243D47] text-white text-xs py-2 rounded-md hover:bg-[#91B8C9] hover:text-[#121C21] transition-colors font-medium">
                    Ver Receta
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sección Categorías */}
        <div className="mb-6 pb-20">
          <h2 className="text-xl font-bold text-white mb-4">Categorías</h2>
          
          <div className="grid grid-cols-3 gap-3">
            {categories.map((category) => (
              <div
                key={category.id}
                onClick={() => handleCategoryClick(category.id)}
                className="bg-[#1A2B33] rounded-xl overflow-hidden cursor-pointer hover:bg-[#243D47] transition-colors"
              >
                <div className="relative h-28">
                  <img
                    src={category.imagen}
                    alt={category.nombre}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121C21]/70 to-transparent" />
                </div>
                <div className="p-3 text-center">
                  <h3 className="text-sm font-semibold text-white">
                    {category.nombre}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeScreen;
