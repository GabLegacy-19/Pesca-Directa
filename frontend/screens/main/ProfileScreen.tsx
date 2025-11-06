
import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { User, Mail, Phone, MapPin, Anchor, LogOut, Save } from 'lucide-react';
import { UserRole } from '../../types';

const ProfileScreen: React.FC = () => {
  const { user, logout } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
      nombre: user?.nombre || '',
      telefono: user?.telefono || '',
      ubicacion: user?.ubicacion || '',
      experiencia: user?.experiencia || '',
  });

  if (!user) {
    return null; // Should not happen if routed correctly
  }
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveChanges = () => {
      // In a real app, call an API to update user profile
      console.log("Saving changes:", formData);
      setIsEditing(false);
      // You would also update the user in the AuthContext here
  };


  return (
    <div>
      <header className="bg-ocean-blue p-4 shadow-md">
        <h1 className="text-xl font-bold text-white text-center">Mi Perfil</h1>
      </header>
      <main className="p-4 bg-off-white">
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <User size={64} className="mx-auto text-turquoise-light bg-sea-foam p-3 rounded-full"/>
            <h2 className="text-2xl font-bold text-ocean-blue mt-4">{user.nombre}</h2>
            <p className="text-gray-500">{user.email}</p>
            <span className="mt-2 inline-block bg-turquoise-light text-white text-sm font-semibold px-3 py-1 rounded-full capitalize">{user.role}</span>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md mt-4">
            <h3 className="text-lg font-bold text-ocean-blue mb-4">Información de Contacto</h3>
            <div className="space-y-4">
                <div className="flex items-center">
                    <User className="text-turquoise-light mr-4" />
                    {isEditing ? <input name="nombre" value={formData.nombre} onChange={handleInputChange} className="w-full border-b-2" /> : <span className="text-gray-700">{formData.nombre}</span>}
                </div>
                 <div className="flex items-center">
                    <Mail className="text-turquoise-light mr-4" />
                    <span className="text-gray-700">{user.email}</span>
                </div>
                <div className="flex items-center">
                    <Phone className="text-turquoise-light mr-4" />
                    {isEditing ? <input name="telefono" value={formData.telefono} onChange={handleInputChange} className="w-full border-b-2" placeholder="Número de teléfono"/> : <span className="text-gray-700">{formData.telefono || 'No especificado'}</span>}
                </div>
                 <div className="flex items-center">
                    <MapPin className="text-turquoise-light mr-4" />
                    {isEditing ? <input name="ubicacion" value={formData.ubicacion} onChange={handleInputChange} className="w-full border-b-2" placeholder="Ubicación"/> : <span className="text-gray-700">{formData.ubicacion || 'No especificado'}</span>}
                </div>
                {user.role === UserRole.PESCADOR && (
                     <div className="flex items-center">
                        <Anchor className="text-turquoise-light mr-4" />
                        {isEditing ? <textarea name="experiencia" value={formData.experiencia} onChange={handleInputChange} className="w-full border-b-2" placeholder="Experiencia"/> : <span className="text-gray-700">{formData.experiencia || 'No especificado'}</span>}
                    </div>
                )}
            </div>
            
            {isEditing ? (
                 <button onClick={handleSaveChanges} className="mt-6 w-full bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-md transition-colors flex items-center justify-center">
                    <Save className="mr-2" size={18}/> Guardar Cambios
                </button>
            ) : (
                <button onClick={() => setIsEditing(true)} className="mt-6 w-full bg-sea-foam hover:bg-turquoise-light hover:text-white text-ocean-blue font-bold py-2 px-4 rounded-md transition-colors">
                    Editar Perfil
                </button>
            )}

        </div>

        <button onClick={logout} className="mt-6 w-full bg-coral-accent hover:bg-opacity-90 text-white font-bold py-2 px-4 rounded-md transition-colors flex items-center justify-center">
          <LogOut className="mr-2" size={18}/> Cerrar Sesión
        </button>
      </main>
    </div>
  );
};

export default ProfileScreen;
