import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Fish, Package, User, History, Plus } from 'lucide-react';

const InicioPescador: React.FC = () => {
  const navigate = useNavigate();
  const pescador = JSON.parse(localStorage.getItem('currentPescador') || '{}');

  return (
    <div className="min-h-screen bg-[#0A1628]">

      <div className="bg-[#0A1628] text-white p-6">
        <h2 className="text-sm text-gray-400 mb-1">PescaDirecta</h2>
        <h1 className="text-2xl font-bold">¡Hola, {pescador.nombre?.split(' ')[0]}!</h1>
      </div>

      <div className="px-6 mb-6">
        <div className="relative h-40 rounded-lg overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800" 
            alt="Banner" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
            <div>
              <h3 className="text-white font-bold text-lg">Directo al Mercado</h3>
              <p className="text-white text-sm">Pescado de calidad que te trae el sabor del océano a tu mesa</p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 mb-6">
        <h2 className="text-white font-bold text-lg mb-4">Categorías</h2>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-[#1a2942] rounded-lg p-4 text-center">
            <div className="bg-[#2a3f5f] rounded-lg h-20 mb-2 flex items-center justify-center">
              <Fish className="text-turquoise-light" size={40} />
            </div>
            <p className="text-white text-sm">Pescados Marinos</p>
          </div>
          <div className="bg-[#1a2942] rounded-lg p-4 text-center">
            <div className="bg-[#2a3f5f] rounded-lg h-20 mb-2 flex items-center justify-center">
              <Package className="text-turquoise-light" size={40} />
            </div>
            <p className="text-white text-sm">Mariscos</p>
          </div>
          <div className="bg-[#1a2942] rounded-lg p-4 text-center">
            <div className="bg-[#2a3f5f] rounded-lg h-20 mb-2 flex items-center justify-center">
              <Fish className="text-turquoise-light" size={40} />
            </div>
            <p className="text-white text-sm">Moluscos</p>
          </div>
        </div>
      </div>

      <div className="px-6 mb-20">
        <h2 className="text-white font-bold text-lg mb-4">Venta de Hoy</h2>
        <div className="space-y-3">
          <div className="bg-[#1a2942] rounded-lg p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img 
                src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=100" 
                alt="Calamar" 
                className="w-16 h-16 rounded-lg object-cover"
              />
              <div>
                <p className="text-white font-semibold">Calamar</p>
                <p className="text-gray-400 text-sm">Disponibilidad: 20 kg</p>
              </div>
            </div>
          </div>
          <div className="bg-[#1a2942] rounded-lg p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img 
                src="https://images.unsplash.com/photo-1535591273668-578e31182c4f?w=100" 
                alt="Langostinos" 
                className="w-16 h-16 rounded-lg object-cover"
              />
              <div>
                <p className="text-white font-semibold">Langostinos</p>
                <p className="text-gray-400 text-sm">Disponibilidad: 12 kg</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-[#0A1628] border-t border-gray-800">
        <div className="max-w-md mx-auto flex justify-around py-3">
          <button onClick={() => navigate('/inicio-pescador')} className="flex flex-col items-center text-turquoise-light">
            <Fish size={24} />
            <span className="text-xs mt-1">Inicio</span>
          </button>
          <button onClick={() => navigate('/publicacion-pescador')} className="flex flex-col items-center text-gray-400">
            <Plus size={24} />
            <span className="text-xs mt-1">Publicar</span>
          </button>
          <button onClick={() => navigate('/productos-pescador')} className="flex flex-col items-center text-gray-400">
            <Package size={24} />
            <span className="text-xs mt-1">Mis Productos</span>
          </button>
          <button onClick={() => navigate('/historial-pescador')} className="flex flex-col items-center text-gray-400">
            <History size={24} />
            <span className="text-xs mt-1">Historial</span>
          </button>
          <button onClick={() => navigate('/perfil-pescador')} className="flex flex-col items-center text-gray-400">
            <User size={24} />
            <span className="text-xs mt-1">Perfil</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default InicioPescador;