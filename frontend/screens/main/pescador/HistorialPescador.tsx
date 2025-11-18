import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Fish, Package, User, History, Plus } from 'lucide-react';

const HistorialPescador: React.FC = () => {
  const navigate = useNavigate();

  const ventasRecientes = [
    { id: 1, nombre: 'Corvina', peso: '2 kg', precio: 120, imagen: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=100' },
    { id: 2, nombre: 'Lenguado', peso: '1.5 kg', precio: 90, imagen: 'https://images.unsplash.com/photo-1535591273668-578e31182c4f?w=100' },
    { id: 3, nombre: 'Mero', peso: '3 kg', precio: 150, imagen: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=100' }
  ];

  return (
    <div className="min-h-screen bg-[#0A1628]">

      <div className="bg-[#0A1628] text-white p-4 flex items-center">
        <button onClick={() => navigate('/inicio-pescador')}>
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl font-bold ml-4">Mi Historial de Ventas</h1>
      </div>

      <div className="p-6">
        <h2 className="text-white font-bold text-lg mb-4">Resumen</h2>
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-[#1a2942] border border-gray-700 rounded-lg p-4">
            <p className="text-gray-400 text-sm mb-2">Ganancia Total</p>
            <p className="text-white text-2xl font-bold">S/1,250</p>
          </div>
          <div className="bg-[#1a2942] border border-gray-700 rounded-lg p-4">
            <p className="text-gray-400 text-sm mb-2">Número de Ventas</p>
            <p className="text-white text-2xl font-bold">15</p>
          </div>
        </div>

        <div className="bg-[#1a2942] border border-gray-700 rounded-lg p-4 mb-6">
          <p className="text-gray-400 text-sm mb-2">Producto Más Vendido</p>
          <p className="text-white text-xl font-bold">Corvina</p>
        </div>

        <h2 className="text-white font-bold text-lg mb-4">Ventas Recientes</h2>
        <div className="space-y-3">
          {ventasRecientes.map((venta) => (
            <div key={venta.id} className="bg-[#1a2942] rounded-lg p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img 
                  src={venta.imagen} 
                  alt={venta.nombre} 
                  className="w-12 h-12 rounded-lg object-cover"
                />
                <div>
                  <p className="text-white font-semibold">{venta.nombre}</p>
                  <p className="text-gray-400 text-sm">{venta.peso}</p>
                </div>
              </div>
              <p className="text-turquoise-light font-bold">S/{venta.precio}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-[#0A1628] border-t border-gray-800">
        <div className="max-w-md mx-auto flex justify-around py-3">
          <button onClick={() => navigate('/inicio-pescador')} className="flex flex-col items-center text-gray-400">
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
          <button onClick={() => navigate('/historial-pescador')} className="flex flex-col items-center text-turquoise-light">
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

export default HistorialPescador;