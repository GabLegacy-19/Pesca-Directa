
import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types';
import { Link } from 'react-router-dom';
import { DollarSign, Package, Star, Fish, CookingPot } from 'lucide-react';

const StatCard: React.FC<{ icon: React.ReactNode; label: string; value: string | number }> = ({ icon, label, value }) => (
  <div className="bg-white p-4 rounded-xl shadow-md flex items-center space-x-4">
    <div className="bg-sea-foam p-3 rounded-full">{icon}</div>
    <div>
      <p className="text-sm text-gray-500">{label}</p>
      <p className="text-2xl font-bold text-ocean-blue">{value}</p>
    </div>
  </div>
);

const HomePescador: React.FC = () => {
    const { user } = useAuth();
    return (
        <div className="p-4 space-y-6">
            <h1 className="text-2xl font-bold text-ocean-blue">¡Hola, {user?.nombre}!</h1>
            <p className="text-gray-600">Aquí está el resumen de tu actividad hoy.</p>
            
            <div className="grid grid-cols-2 gap-4">
                <StatCard icon={<DollarSign className="text-ocean-blue" />} label="Ventas Totales" value="S/ 1,250" />
                <StatCard icon={<Package className="text-ocean-blue" />} label="Pedidos Pendientes" value="3" />
                <StatCard icon={<Fish className="text-ocean-blue" />} label="Productos Activos" value="8" />
                <StatCard icon={<Star className="text-ocean-blue" />} label="Reseñas Nuevas" value="2" />
            </div>

            <div className="bg-turquoise-light text-white p-4 rounded-lg shadow-lg">
                <h3 className="font-bold mb-2">Acceso Rápido</h3>
                <div className="flex justify-around">
                    <Link to="/app/productos" className="text-center hover:opacity-80">
                        <Package size={28} className="mx-auto" />
                        <span className="text-sm">Mis Productos</span>
                    </Link>
                    <Link to="/app/pedidos" className="text-center hover:opacity-80">
                        <Package size={28} className="mx-auto" />
                        <span className="text-sm">Ver Pedidos</span>
                    </Link>
                </div>
            </div>
        </div>
    );
};

const HomeCliente: React.FC = () => {
    const { user } = useAuth();
    return (
        <div className="p-4 space-y-6">
            <h1 className="text-2xl font-bold text-ocean-blue">¡Bienvenido, {user?.nombre}!</h1>
            <p className="text-gray-600">Descubre el pescado más fresco.</p>

            <div className="bg-ocean-blue text-white p-6 rounded-xl shadow-lg flex flex-col items-center text-center">
                <h2 className="text-xl font-bold">¡Oferta del Día!</h2>
                <p className="mt-1 mb-3">20% de descuento en todo el Lenguado.</p>
                <Link to="/app/productos" className="bg-coral-accent font-bold py-2 px-6 rounded-full hover:bg-opacity-90 transition-transform hover:scale-105">
                    Ver Ofertas
                </Link>
            </div>

            <div className="space-y-4">
                <h3 className="font-semibold text-lg text-gray-700">Explorar</h3>
                <div className="grid grid-cols-2 gap-4">
                    <Link to="/app/productos" className="bg-white p-4 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow">
                        <Fish size={32} className="mx-auto text-turquoise-light mb-2" />
                        <span className="font-semibold text-ocean-blue">Ver Productos</span>
                    </Link>
                    <Link to="/app/recetas" className="bg-white p-4 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow">
                        <CookingPot size={32} className="mx-auto text-turquoise-light mb-2" />
                        <span className="font-semibold text-ocean-blue">Buscar Recetas</span>
                    </Link>
                </div>
            </div>
        </div>
    );
};


const HomeScreen: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="bg-off-white min-h-full">
        <header className="bg-ocean-blue p-4 shadow-md">
            <h2 className="text-white text-xl font-bold text-center">PescaDirecta</h2>
        </header>
        {user?.role === UserRole.CLIENTE ? <HomeCliente /> : <HomePescador />}
    </div>
  );
};

export default HomeScreen;
