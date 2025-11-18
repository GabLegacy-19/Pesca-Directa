import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Fish, Package, User, History, Plus } from 'lucide-react';

const ProductoPescador: React.FC = () => {
  const navigate = useNavigate();

  const productosPendientes = [
    { id: 1, nombre: 'Corvina', precio: 15.00, imagen: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=100' },
    { id: 2, nombre: 'Lenguado', precio: 20.00, imagen: 'https://images.unsplash.com/photo-1535591273668-578e31182c4f?w=100' },
    { id: 3, nombre: 'Bonito', precio: 12.00, imagen: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=100' }
  ];

  return (
    <div className="min-h-screen bg-[#0A1628]">

      <div className="bg-[#0A1628] text-white p-4 flex items-center">
        <button onClick={() => navigate('/inicio-pescador')}>
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl font-bold ml-4">Productos Pendientes</h1>
      </div>

      <div className="p-6">
        <p className="text-gray-400 text-sm mb-6">
          Tus productos están siendo revisados por nuestros administradores. Recibirás una notificación una vez que sean aprobados.
        </p>

        <div className="space-y-4">
          {productosPendientes.map((producto) => (
            <div key={producto.id} className="bg-[#1a2942] rounded-lg p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img 
                  src={producto.imagen} 
                  alt={producto.nombre} 
                  className="w-12 h-12 rounded-lg object-cover"
                />
                <div>
                  <p className="text-white font-semibold">{producto.nombre}</p>
                  <p className="text-turquoise-light text-sm">S/{producto.precio.toFixed(2)}</p>
                </div>
              </div>
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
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
          <button onClick={() => navigate('/productos-pescador')} className="flex flex-col items-center text-turquoise-light">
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

export default ProductoPescador;