import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types';
import { Fish, User as UserIcon, PlusCircle } from 'lucide-react';

const RegisterScreen: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [ubicacion, setUbicacion] = useState('');
  const [distrito, setDistrito] = useState('');
  const [role, setRole] = useState<UserRole>(UserRole.CLIENTE);
  const { register, error, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validar que las contraseñas coincidan
    if (password !== confirmPassword) {
      alert('Las contraseñas no coinciden');
      return;
    }

    // Validar número de teléfono (solo números, 9 dígitos)
    if (telefono && !/^\d{9}$/.test(telefono)) {
      alert('El teléfono debe tener 9 dígitos');
      return;
    }

    try {
      await register(email, password, nombre, role, telefono, ubicacion, distrito);
      navigate('/app/home');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-ocean-blue p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Fish className="mx-auto text-turquoise-light" size={64} />
          <h1 className="text-4xl font-bold text-white mt-2">PescaDirecta</h1>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-xl p-8 max-h-[90vh] overflow-y-auto">
          <h2 className="text-2xl font-bold text-ocean-blue text-center mb-6">Crear Cuenta</h2>
          
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">Quiero ser:</label>
            <div className="flex rounded-md shadow-sm">
              <button 
                type="button" 
                onClick={() => setRole(UserRole.CLIENTE)} 
                className={`flex-1 inline-flex items-center justify-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-l-md transition-colors ${
                  role === UserRole.CLIENTE 
                    ? 'bg-turquoise-light text-white border-turquoise-light' 
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                <UserIcon className="mr-2" size={16} /> Cliente
              </button>
              <button 
                type="button" 
                onClick={() => setRole(UserRole.PESCADOR)} 
                className={`flex-1 inline-flex items-center justify-center px-4 py-2 border-t border-b border-r border-gray-300 text-sm font-medium rounded-r-md transition-colors ${
                  role === UserRole.PESCADOR 
                    ? 'bg-turquoise-light text-white border-turquoise-light' 
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Fish className="mr-2" size={16} /> Pescador
              </button>
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="nombre">
              Nombre Completo <span className="text-red-500">*</span>
            </label>
            <input 
              id="nombre" 
              type="text" 
              value={nombre} 
              onChange={(e) => setNombre(e.target.value)} 
              required 
              placeholder="Ingresa tu nombre completo"
              className="shadow-sm appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-turquoise-light" 
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
              Correo Electrónico <span className="text-red-500">*</span>
            </label>
            <input 
              id="email" 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
              placeholder="Ingresa tu correo electrónico"
              className="shadow-sm appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-turquoise-light" 
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="telefono">
              Número de Teléfono <span className="text-red-500">*</span>
            </label>
            <input 
              id="telefono" 
              type="tel" 
              value={telefono} 
              onChange={(e) => setTelefono(e.target.value)} 
              required
              placeholder="Ingresa tu número de teléfono"
              maxLength={9}
              pattern="\d{9}"
              className="shadow-sm appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-turquoise-light" 
            />
            <p className="text-xs text-gray-500 mt-1">Debe tener 9 dígitos</p>
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="ubicacion">
              Dirección de Envío Principal <span className="text-red-500">*</span>
            </label>
            <input 
              id="ubicacion" 
              type="text" 
              value={ubicacion} 
              onChange={(e) => setUbicacion(e.target.value)} 
              required
              placeholder="Calle y Número"
              className="shadow-sm appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-turquoise-light" 
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="distrito">
              Distrito/Provincia <span className="text-red-500">*</span>
            </label>
            <select 
              id="distrito" 
              value={distrito} 
              onChange={(e) => setDistrito(e.target.value)} 
              required
              className="shadow-sm appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-turquoise-light"
            >
              <option value="">Selecciona tu distrito/provincia</option>
              <option value="Lima - Miraflores">Lima - Miraflores</option>
              <option value="Lima - San Isidro">Lima - San Isidro</option>
              <option value="Lima - Surco">Lima - Surco</option>
              <option value="Lima - La Molina">Lima - La Molina</option>
              <option value="Lima - San Borja">Lima - San Borja</option>
              <option value="Callao - Callao">Callao - Callao</option>
              <option value="Callao - Ventanilla">Callao - Ventanilla</option>
              <option value="Callao - La Perla">Callao - La Perla</option>
              <option value="Lima - Barranco">Lima - Barranco</option>
              <option value="Lima - Chorrillos">Lima - Chorrillos</option>
              <option value="Lima - San Miguel">Lima - San Miguel</option>
              <option value="Lima - Pueblo Libre">Lima - Pueblo Libre</option>
              <option value="Lima - Jesús María">Lima - Jesús María</option>
              <option value="Lima - Lince">Lima - Lince</option>
              <option value="Lima - Magdalena">Lima - Magdalena</option>
            </select>
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
              Contraseña <span className="text-red-500">*</span>
            </label>
            <input 
              id="password" 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
              placeholder="Ingresa tu contraseña"
              minLength={6}
              className="shadow-sm appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-turquoise-light" 
            />
            <p className="text-xs text-gray-500 mt-1">Mínimo 6 caracteres</p>
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="confirmPassword">
              Confirmar Contraseña <span className="text-red-500">*</span>
            </label>
            <input 
              id="confirmPassword" 
              type="password" 
              value={confirmPassword} 
              onChange={(e) => setConfirmPassword(e.target.value)} 
              required 
              placeholder="Confirma tu contraseña"
              minLength={6}
              className="shadow-sm appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-turquoise-light" 
            />
          </div>
          
          {error && <p className="text-coral-accent text-sm mb-4 text-center">{error}</p>}

          <button 
            type="submit" 
            disabled={loading} 
            className="w-full bg-ocean-blue hover:bg-turquoise-light text-white font-bold py-2 px-4 rounded-md focus:outline-none focus:shadow-outline transition-colors duration-300 flex items-center justify-center disabled:bg-gray-400"
          >
            {loading ? (
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
            ) : (
              <>
                <PlusCircle className="mr-2" size={18} /> Registrarme
              </>
            )}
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