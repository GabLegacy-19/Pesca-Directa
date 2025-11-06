
import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Fish, Ship, CookingPot, User as UserIcon, ScrollText } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';

interface NavItemProps {
  to: string;
  icon: React.ReactNode;
  label: string;
}

const NavItem: React.FC<NavItemProps> = ({ to, icon, label }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex flex-col items-center justify-center w-full pt-2 pb-1 transition-colors duration-200 ${
        isActive ? 'text-turquoise-light' : 'text-gray-400 hover:text-turquoise-light'
      }`
    }
  >
    {icon}
    <span className="text-xs mt-1">{label}</span>
  </NavLink>
);

const BottomNav: React.FC = () => {
  const { user } = useAuth();
  
  const commonRoutes = [
    { to: '/app/home', icon: <Home size={24} />, label: 'Inicio' },
    { to: '/app/productos', icon: <Fish size={24} />, label: 'Productos' },
    { to: '/app/recetas', icon: <CookingPot size={24} />, label: 'Recetas' },
    { to: '/app/perfil', icon: <UserIcon size={24} />, label: 'Perfil' },
  ];
  
  const clientRoutes = [
     ...commonRoutes.slice(0, 2),
     { to: '/app/pedidos', icon: <ScrollText size={24} />, label: 'Pedidos' },
     ...commonRoutes.slice(2),
  ];
  
  const fishermanRoutes = [
     ...commonRoutes.slice(0, 2),
     { to: '/app/pedidos', icon: <Ship size={24} />, label: 'Pedidos' },
     ...commonRoutes.slice(2),
  ];

  const routes = user?.role === UserRole.CLIENTE ? clientRoutes : fishermanRoutes;

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t border-gray-200 shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
      <div className="flex justify-around h-16">
        {routes.map((route) => (
            // A simple keying strategy, assuming labels are unique
           <NavItem key={route.label} to={route.to} icon={route.icon} label={route.label} />
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;
