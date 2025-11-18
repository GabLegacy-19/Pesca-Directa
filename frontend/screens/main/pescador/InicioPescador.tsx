import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Fish, Package, TrendingUp, Settings } from 'lucide-react';

const InicioPescador: React.FC = () => {
  const navigate = useNavigate();
  const pescador = JSON.parse(localStorage.getItem('currentPescador') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('currentPescador');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-ocean-blue text-white p-6">
        <h1 className="text-2xl font-bold">Bienvenido, {pescador.nombre}</h1>
        <p className="text-sea-foam">Panel de Pescador</p>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow p-4 text-center">
            <Fish className="mx-auto text-turquoise-light mb-2" size={32} />
            <p className="text-gray-600 text-sm">Productos</p>
            <p className="text-2xl font-bold text-ocean-blue">0</p>
          </div>
          <div className="bg-white rounded-lg shadow p-4 text-center">
            <Package className="mx-auto text-turquoise-light mb-2" size={32} />
            <p className="text-gray-600 text-sm">Ventas</p>
            <p className="text-2xl font-bold text-ocean-blue">0</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-4 mb-4">
          <h2 className="text-lg font-bold text-ocean-blue mb-2">Información del Pescador</h2>
          <div className="space-y-2 text-sm">
            <p><span className="font-semibold">Email:</span> {pescador.correo}</p>
            <p><span className="font-semibold">Teléfono:</span> {pescador.telefono}</p>
            <p><span className="font-semibold">Región:</span> {pescador.region}</p>
            <p><span className="font-semibold">Embarcación:</span> {pescador.embarcacion}</p>
            <p><span className="font-semibold">Licencia:</span> {pescador.licencia}</p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="w-full bg-coral-accent text-white font-bold py-3 px-4 rounded-md hover:bg-red-600 transition-colors"
        >
          Cerrar Sesión
        </button>
      </div>
    </div>
  );
};

export default InicioPescador;