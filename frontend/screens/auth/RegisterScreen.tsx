import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types';
import { Fish, User as UserIcon, PlusCircle } from 'lucide-react';

const RegisterScreen: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nombre, setNombre] = useState('');
  const [role, setRole] = useState<UserRole>(UserRole.CLIENTE);
  const { register, error, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Si es pescador, redirigir al formulario especial
    if (role === UserRole.PESCADOR) {
      navigate('/registro-pescador');
      return;
    }

    try {
      await register(email, password, nombre, role);
      navigate('/app/home');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-ocean-blue p-6">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <Fish className="mx-auto text-turquoise-light" size={64} />
          <h1 className="text-4xl font-bold text-white mt-2">PescaDirecta</h1>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-xl p-8">
          <h2 className="text-2xl font-bold text-ocean-blue text-center mb-6">Crear Cuenta</h2>
          
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">Quiero ser:</label>
            <div className="flex rounded-md shadow-sm">
              <button type="button" onClick={() => setRole(UserRole.CLIENTE)} className={`flex-1 inline-flex items-center justify-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-l-md transition-colors ${role === UserRole.CLIENTE ? 'bg-turquoise-light text-white border-turquoise-light' : 'bg-white text-gray-700 hover:bg-gray-50'}`}>
                <UserIcon className="mr-2" size={16} /> Cliente
              </button>
              <button type="button" onClick={() => setRole(UserRole.PESCADOR)} className={`flex-1 inline-flex items-center justify-center px-4 py-2 border-t border-b border-r border-gray-300 text-sm font-medium rounded-r-md transition-colors ${role === UserRole.PESCADOR ? 'bg-turquoise-light text-white border-turquoise-light' : 'bg-white text-gray-700 hover:bg-gray-50'}`}>
                <Fish className="mr-2" size={16} /> Pescador
              </button>
            </div>
          </div>

          {role === UserRole.CLIENTE && (
            <>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="nombre">Nombre Completo</label>
                <input id="nombre" type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} required className="shadow-sm appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-turquoise-light" />
              </div>

              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">Correo Electrónico</label>
                <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="shadow-sm appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-turquoise-light" />
              </div>

              <div className="mb-6">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">Contraseña</label>
                <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="shadow-sm appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-turquoise-light" />
              </div>
            </>
          )}
<<<<<<< Updated upstream
=======

          {role === UserRole.PESCADOR && (
            <div className="mb-6 p-4 bg-turquoise-light bg-opacity-10 border border-turquoise-light rounded-md">
              <p className="text-ocean-blue text-sm text-center">
                Al hacer clic en "Continuar", serás redirigido al formulario especial de registro para pescadores.
              </p>
            </div>
          )}
>>>>>>> Stashed changes
          
          {error && <p className="text-coral-accent text-sm mb-4 text-center">{error}</p>}

          <button type="submit" disabled={loading} className="w-full bg-ocean-blue hover:bg-turquoise-light text-white font-bold py-2 px-4 rounded-md focus:outline-none focus:shadow-outline transition-colors duration-300 flex items-center justify-center disabled:bg-gray-400">
<<<<<<< Updated upstream
            {loading ? <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div> : <><PlusCircle className="mr-2" size={18} /> {role === UserRole.PESCADOR ? 'Continuar' : 'Registrarme'}</>}
=======
            {loading ? <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div> : <><PlusCircle className="mr-2" size={18} /> {role === UserRole.PESCADOR ? 'Continuar al Registro de Pescador' : 'Registrarme'}</>}
>>>>>>> Stashed changes
          </button>
          
          <p className="text-center text-sm text-gray-600 mt-6">
            ¿Ya tienes una cuenta?{' '}
            <Link to="/login" className="font-bold text-turquoise-light hover:underline">
              Inicia sesión
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default RegisterScreen;