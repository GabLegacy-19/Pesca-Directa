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
      imagen: 'data:image/jpeg;base64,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',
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
      imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRL1Fyw8meBoO-ZaBVX0GXwTfwN2wKPdKhTnQ&s',
      tipo: 'Variado',
    },
  ];

  // Categorías de productos
  const categories: Category[] = [
    {
      id: '1',
      nombre: 'Pescados Marinos',
      imagen: 'https://e1.pxfuel.com/desktop-wallpaper/544/458/desktop-wallpaper-fish-bottom-sea-shallow-water-water-fish.jpg',
      icon: <Fish size={24} className="text-turquoise-light" />,
    },
    {
      id: '2',
      nombre: 'Mariscos',
      imagen: 'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWFyaXNjb3N8ZW58MHx8MHx8fDA%3D&fm=jpg&q=60&w=3000',
      icon: <Shell size={24} className="text-turquoise-light" />,
    },
    {
      id: '3',
      nombre: 'Moluscos',
      imagen: 'https://images.unsplash.com/photo-1545671913-b89ac1b4ac10?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8b2N0b3B1c3xlbnwwfHwwfHx8MA%3D%3D',
      icon: <Anchor size={24} className="text-turquoise-light" />,
    },
  ];

  const handleRecipeClick = (recipeId: string) => {
    navigate('/app/recetas');
  };

  const handleCategoryClick = (categoryId: string) => {
    navigate('/app/productos');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header con saludo */}
      <div className="bg-ocean-blue text-white p-6 pb-8">
        <h1 className="text-3xl font-bold mb-1">
          ¡Hola, {user?.nombre?.split(' ')[0] || 'Usuario'}!
        </h1>
      </div>

      <div className="px-4 -mt-4">
        {/* Banner "Directo al Mercado" */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-6">
          <div className="relative h-48">
            <img
              src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=400&fit=crop"
              alt="Pescado fresco"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <h2 className="text-white text-2xl font-bold mb-1">
                Directo al Mercado
              </h2>
              <p className="text-white/90 text-sm mb-2">
                Compra pescado fresco del día
              </p>
              <div className="flex items-center gap-2 text-white text-sm">
                <Waves size={16} />
                <span>Disponibilidad: {availableStock}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Sección "¿Qué Cocinar Hoy?" */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <ChefHat className="text-turquoise-light" size={24} />
              ¿Qué Cocinar Hoy?
            </h2>
          </div>
          
          <p className="text-gray-600 text-sm mb-4">
            ¿No sabes qué preparar con tu pescado? ¡Te ayudamos!
          </p>

          <div className="grid grid-cols-3 gap-3">
            {recipes.map((recipe) => (
              <div
                key={recipe.id}
                onClick={() => handleRecipeClick(recipe.id)}
                className="bg-white rounded-xl shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
              >
                <div className="relative h-24">
                  <img
                    src={recipe.imagen}
                    alt={recipe.nombre}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-2">
                  <h3 className="text-xs font-semibold text-gray-800 line-clamp-2 mb-1">
                    {recipe.nombre}
                  </h3>
                  <p className="text-xs text-gray-500">{recipe.tipo}</p>
                </div>
                <div className="px-2 pb-2">
                  <button className="w-full bg-turquoise-light text-white text-xs py-1.5 rounded-md hover:bg-ocean-blue transition-colors">
                    Ver Receta
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sección Categorías */}
        <div className="mb-6 pb-20">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Categorías</h2>
          
          <div className="grid grid-cols-3 gap-3">
            {categories.map((category) => (
              <div
                key={category.id}
                onClick={() => handleCategoryClick(category.id)}
                className="bg-white rounded-xl shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
              >
                <div className="relative h-28">
                  <img
                    src={category.imagen}
                    alt={category.nombre}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>
                <div className="p-3 text-center">
                  <h3 className="text-sm font-semibold text-gray-800">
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
