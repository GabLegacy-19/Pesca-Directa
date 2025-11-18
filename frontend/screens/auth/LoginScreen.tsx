import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types';
import { Fish, User as UserIcon, LogIn } from 'lucide-react';

const LoginScreen: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>(UserRole.CLIENTE);
  const { login, error, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
<<<<<<< Updated upstream
    // Si es pescador, validar contra localStorage
=======
>>>>>>> Stashed changes
    if (role === UserRole.PESCADOR) {
      const pescadoresGuardados = localStorage.getItem('pescadores');
      const pescadores = pescadoresGuardados ? JSON.parse(pescadoresGuardados) : [];
      
      const pescadorEncontrado = pescadores.find(
        (p: any) => p.correo === email && p.password === password
      );

      if (pescadorEncontrado) {
        localStorage.setItem('currentPescador', JSON.stringify(pescadorEncontrado));
        navigate('/inicio-pescador');
        return;
      } else {
        alert('Credenciales incorrectas');
        return;
      }
    }

    try {
      await login(email, password, role);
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
          <p className="text-sea-foam mt-1">Fresco del mar a tu mesa.</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-xl p-8">
          <h2 className="text-2xl font-bold text-ocean-blue text-center mb-6">Iniciar Sesión</h2>
          
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">Soy un:</label>
            <div className="flex rounded-md shadow-sm">
              <button type="button" onClick={() => setRole(UserRole.CLIENTE)} className={`flex-1 inline-flex items-center justify-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-l-md transition-colors ${role === UserRole.CLIENTE ? 'bg-turquoise-light text-white border-turquoise-light' : 'bg-white text-gray-700 hover:bg-gray-50'}`}>
                <UserIcon className="mr-2" size={16} /> Cliente
              </button>
              <button type="button" onClick={() => setRole(UserRole.PESCADOR)} className={`flex-1 inline-flex items-center justify-center px-4 py-2 border-t border-b border-r border-gray-300 text-sm font-medium rounded-r-md transition-colors ${role === UserRole.PESCADOR ? 'bg-turquoise-light text-white border-turquoise-light' : 'bg-white text-gray-700 hover:bg-gray-50'}`}>
                <Fish className="mr-2" size={16} /> Pescador
              </button>
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">Correo Electrónico</label>
            <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="shadow-sm appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-turquoise-light" />
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">Contraseña</label>
            <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="shadow-sm appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-turquoise-light" />
          </div>
          
          {error && <p className="text-coral-accent text-sm mb-4 text-center">{error}</p>}

          <button type="submit" disabled={loading} className="w-full bg-ocean-blue hover:bg-turquoise-light text-white font-bold py-2 px-4 rounded-md focus:outline-none focus:shadow-outline transition-colors duration-300 flex items-center justify-center disabled:bg-gray-400">
            {loading ? <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div> : <><LogIn className="mr-2" size={18} /> Ingresar</>}
          </button>
          
          <p className="text-center text-sm text-gray-600 mt-6">
            ¿No tienes una cuenta?{' '}
            <Link to="/register" className="font-bold text-turquoise-light hover:underline">
              Regístrate aquí
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default LoginScreen;