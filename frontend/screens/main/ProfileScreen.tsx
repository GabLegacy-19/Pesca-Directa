import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  User, 
  Phone, 
  MapPin, 
  Fish, 
  Bell, 
  Shield, 
  Moon, 
  LogOut, 
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { UserRole } from '../../types';

const ProfileScreen: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#121C21] pb-20">
      {/* Header */}
      <header className="bg-[#1A2B33] p-4 flex items-center border-b border-[#243D47]">
        <button 
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-[#243D47] rounded-lg transition-colors"
        >
          <ChevronLeft size={24} className="text-white" />
        </button>
        <h1 className="flex-1 text-xl font-bold text-white text-center mr-10">
          Perfil
        </h1>
      </header>

      {/* Profile Header */}
      <div className="p-6 text-center">
        <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#91B8C9] to-[#243D47] p-1">
          <div className="w-full h-full rounded-full bg-[#1A2B33] flex items-center justify-center overflow-hidden">
            <img
              src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user.nombre)}&background=91B8C9&color=fff&size=128`}
              alt={user.nombre}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <h2 className="text-2xl font-bold text-white mb-1">
          Hola, {user.nombre}
        </h2>
        <p className="text-[#91B8C9] text-sm">
          {user.email}
        </p>
      </div>

      {/* Información Personal */}
      <div className="px-4 mb-6">
        <h3 className="text-white font-semibold mb-3 px-2">
          Información Personal
        </h3>
        <div className="bg-[#1A2B33] rounded-xl overflow-hidden border border-[#243D47]">
          {/* Teléfono */}
          <div className="flex items-center p-4 border-b border-[#243D47]">
            <div className="w-10 h-10 rounded-lg bg-[#243D47] flex items-center justify-center mr-3">
              <Phone size={20} className="text-[#91B8C9]" />
            </div>
            <div className="flex-1">
              <p className="text-xs text-[#91B8C9] mb-0.5">Teléfono</p>
              <p className="text-white font-medium">
                {user.telefono || 'No especificado'}
              </p>
            </div>
          </div>

          {/* Dirección */}
          <div className="flex items-center p-4">
            <div className="w-10 h-10 rounded-lg bg-[#243D47] flex items-center justify-center mr-3">
              <MapPin size={20} className="text-[#91B8C9]" />
            </div>
            <div className="flex-1">
              <p className="text-xs text-[#91B8C9] mb-0.5">Dirección de Envío</p>
              <p className="text-white font-medium text-sm">
                {user.ubicacion || 'No especificado'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Preferencias (solo para clientes) */}
      {user.role === UserRole.CLIENTE && (
        <div className="px-4 mb-6">
          <h3 className="text-white font-semibold mb-3 px-2">
            Preferencias
          </h3>
          <div className="bg-[#1A2B33] rounded-xl overflow-hidden border border-[#243D47]">
            <button className="w-full flex items-center p-4 hover:bg-[#243D47] transition-colors">
              <div className="w-10 h-10 rounded-lg bg-[#243D47] flex items-center justify-center mr-3">
                <Fish size={20} className="text-[#91B8C9]" />
              </div>
              <span className="flex-1 text-left text-white font-medium">
                Tipos de Pescado Favoritos
              </span>
              <ChevronRight size={20} className="text-[#91B8C9]" />
            </button>
          </div>
        </div>
      )}

      {/* Configuración */}
      <div className="px-4 mb-6">
        <h3 className="text-white font-semibold mb-3 px-2">
          Configuración
        </h3>
        <div className="bg-[#1A2B33] rounded-xl overflow-hidden border border-[#243D47]">
          {/* Notificaciones */}
          <button className="w-full flex items-center p-4 border-b border-[#243D47] hover:bg-[#243D47] transition-colors">
            <div className="w-10 h-10 rounded-lg bg-[#243D47] flex items-center justify-center mr-3">
              <Bell size={20} className="text-[#91B8C9]" />
            </div>
            <span className="flex-1 text-left text-white font-medium">
              Notificaciones
            </span>
            <ChevronRight size={20} className="text-[#91B8C9]" />
          </button>

          {/* Privacidad */}
          <button className="w-full flex items-center p-4 border-b border-[#243D47] hover:bg-[#243D47] transition-colors">
            <div className="w-10 h-10 rounded-lg bg-[#243D47] flex items-center justify-center mr-3">
              <Shield size={20} className="text-[#91B8C9]" />
            </div>
            <span className="flex-1 text-left text-white font-medium">
              Privacidad
            </span>
            <ChevronRight size={20} className="text-[#91B8C9]" />
          </button>

          {/* Modo Oscuro */}
          <div className="flex items-center p-4">
            <div className="w-10 h-10 rounded-lg bg-[#243D47] flex items-center justify-center mr-3">
              <Moon size={20} className="text-[#91B8C9]" />
            </div>
            <span className="flex-1 text-left text-white font-medium">
              Modo Oscuro
            </span>
            <div className="relative">
              <input
                type="checkbox"
                checked={true}
                readOnly
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-[#91B8C9] rounded-full peer peer-focus:ring-2 peer-focus:ring-[#91B8C9]/50">
                <div className="absolute top-0.5 right-0.5 w-5 h-5 bg-white rounded-full transition-transform"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Botones de acción */}
      <div className="px-4 space-y-3">
        {/* Editar Perfil */}
        <button 
          onClick={() => {/* Navegar a editar perfil */}}
          className="w-full bg-[#243D47] hover:bg-[#2a4a56] text-white font-semibold py-3.5 rounded-xl transition-colors"
        >
          Editar Perfil
        </button>

        {/* Cerrar Sesión */}
        <button 
          onClick={handleLogout}
          className="w-full bg-[#1A2B33] hover:bg-red-500/20 text-white font-semibold py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2 border border-[#243D47] hover:border-red-500/30"
        >
          <LogOut size={20} />
          Cerrar Sesión
        </button>
      </div>

      {/* Información adicional para pescadores */}
      {user.role === UserRole.PESCADOR && user.experiencia && (
        <div className="px-4 mt-6">
          <div className="bg-[#1A2B33] rounded-xl p-4 border border-[#243D47]">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[#243D47] flex items-center justify-center">
                <Fish size={24} className="text-[#91B8C9]" />
              </div>
              <div>
                <p className="text-xs text-[#91B8C9] mb-0.5">Experiencia</p>
                <p className="text-white font-semibold">
                  {user.experiencia}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileScreen;
