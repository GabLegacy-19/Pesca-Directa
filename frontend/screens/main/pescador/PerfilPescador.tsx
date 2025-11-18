import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Phone, MapPin, Bell, Shield, Moon, Fish, Package, User, History, Plus } from 'lucide-react';

const PerfilPescador: React.FC = () => {
  const navigate = useNavigate();
  const pescador = JSON.parse(localStorage.getItem('currentPescador') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('currentPescador');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#0A1628]">

      <div className="bg-[#0A1628] text-white p-4 flex items-center justify-between">
        <button onClick={() => navigate('/inicio-pescador')}>
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl font-bold">Perfil</h1>
        <div className="w-6"></div>
      </div>

      <div className="p-6">

        <div className="flex flex-col items-center mb-8">
          <div className="w-24 h-24 bg-gradient-to-br from-turquoise-light to-ocean-blue rounded-full flex items-center justify-center mb-3">
            <User size={48} className="text-white" />
          </div>
          <h2 className="text-white text-xl font-bold">Hola, {pescador.nombre?.split(' ')[0] || 'Pescador'}</h2>
          <p className="text-gray-400 text-sm">{pescador.correo}</p>
        </div>

        <div className="mb-6">
          <h3 className="text-white font-bold mb-3">Información Personal</h3>
          <div className="space-y-3">
            <div className="bg-[#1a2942] rounded-lg p-4 flex items-center gap-3">
              <div className="bg-[#2a3f5f] p-2 rounded-lg">
                <Phone size={20} className="text-turquoise-light" />
              </div>
              <div>
                <p className="text-gray-400 text-xs">Teléfono</p>
                <p className="text-white">{pescador.telefono || '+51 987 654 321'}</p>
              </div>
            </div>
            <div className="bg-[#1a2942] rounded-lg p-4 flex items-center gap-3">
              <div className="bg-[#2a3f5f] p-2 rounded-lg">
                <MapPin size={20} className="text-turquoise-light" />
              </div>
              <div>
                <p className="text-gray-400 text-xs">Dirección de Envío</p>
                <p className="text-white">{pescador.region || 'Av. Los Pescadores 123, Lima'}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <h3 className="text-white font-bold mb-3">Configuración</h3>
          <div className="space-y-3">
            <button className="w-full bg-[#1a2942] rounded-lg p-4 flex items-center gap-3">
              <div className="bg-[#2a3f5f] p-2 rounded-lg">
                <Bell size={20} className="text-turquoise-light" />
              </div>
              <span className="text-white">Notificaciones</span>
            </button>
            <button className="w-full bg-[#1a2942] rounded-lg p-4 flex items-center gap-3">
              <div className="bg-[#2a3f5f] p-2 rounded-lg">
                <Shield size={20} className="text-turquoise-light" />
              </div>
              <span className="text-white">Privacidad</span>
            </button>
            <button className="w-full bg-[#1a2942] rounded-lg p-4 flex items-center gap-3">
              <div className="bg-[#2a3f5f] p-2 rounded-lg">
                <Moon size={20} className="text-turquoise-light" />
              </div>
              <span className="text-white">Modo Oscuro</span>
            </button>
          </div>
        </div>

        <button className="w-full bg-[#1a2942] text-white font-bold py-3 px-4 rounded-lg mb-3">
          Editar Perfil
        </button>
        <button 
          onClick={handleLogout}
          className="w-full bg-coral-accent text-white font-bold py-3 px-4 rounded-lg"
        >
          Cerrar Sesión
        </button>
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
          <button onClick={() => navigate('/historial-pescador')} className="flex flex-col items-center text-gray-400">
            <History size={24} />
            <span className="text-xs mt-1">Historial</span>
          </button>
          <button onClick={() => navigate('/perfil-pescador')} className="flex flex-col items-center text-turquoise-light">
            <User size={24} />
            <span className="text-xs mt-1">Perfil</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default PerfilPescador;