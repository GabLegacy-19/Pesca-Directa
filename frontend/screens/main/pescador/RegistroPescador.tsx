import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const RegistroPescador: React.FC = () => {
  const navigate = useNavigate();
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [confirmarPassword, setConfirmarPassword] = useState('');
  const [telefono, setTelefono] = useState('');
  const [region, setRegion] = useState('');
  const [embarcacion, setEmbarcacion] = useState('');
  const [licencia, setLicencia] = useState('');

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (password !== confirmarPassword) {
      alert('Las contraseñas no coinciden');
      return;
    }

    const nuevoPescador = {
      id: Date.now().toString(),
      nombre,
      correo,
      password,
      telefono,
      region,
      embarcacion,
      licencia,
      rol: 'PESCADOR',
      fechaRegistro: new Date().toISOString()
    };

    try {
      // Guardar en localStorage
      const pescadoresGuardados = localStorage.getItem('pescadores');
      const pescadores = pescadoresGuardados ? JSON.parse(pescadoresGuardados) : [];
      pescadores.push(nuevoPescador);
      localStorage.setItem('pescadores', JSON.stringify(pescadores));

      // Guardar también en archivo JSON (simulación)
      const blob = new Blob([JSON.stringify(pescadores, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'pescadores.json';
      
      alert('Registro exitoso! Se ha descargado el archivo JSON.');
      
      // Redirigir al login para que inicie sesión
      navigate('/login');
    } catch (error) {
      console.error('Error al registrar:', error);
      alert('Error al registrar. Intenta nuevamente.');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-ocean-blue p-6">
      <div className="w-full max-w-sm">
        <button 
          onClick={() => navigate('/register')} 
          className="flex items-center text-white mb-4 hover:text-turquoise-light transition-colors"
        >
          <ArrowLeft size={20} className="mr-2" />
          Volver
        </button>

        <form onSubmit={handleRegister} className="bg-white rounded-lg shadow-xl p-8">
          <h2 className="text-2xl font-bold text-ocean-blue text-center mb-6">Registro Pescador</h2>
          
          <div className="mb-4">
            <input 
              className="shadow-sm appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-turquoise-light" 
              placeholder="Nombre Completo" 
              value={nombre} 
              onChange={e => setNombre(e.target.value)}
              required
            />
          </div>

          <div className="mb-4">
            <input 
              className="shadow-sm appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-turquoise-light" 
              type="email"
              placeholder="Correo Electrónico" 
              value={correo} 
              onChange={e => setCorreo(e.target.value)}
              required
            />
          </div>

          <div className="mb-4">
            <input 
              className="shadow-sm appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-turquoise-light" 
              type="password" 
              placeholder="Contraseña" 
              value={password} 
              onChange={e => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="mb-4">
            <input 
              className="shadow-sm appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-turquoise-light" 
              type="password" 
              placeholder="Confirmar Contraseña" 
              value={confirmarPassword} 
              onChange={e => setConfirmarPassword(e.target.value)}
              required
            />
          </div>

          <div className="mb-4">
            <input 
              className="shadow-sm appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-turquoise-light" 
              placeholder="Número de Teléfono" 
              value={telefono} 
              onChange={e => setTelefono(e.target.value)}
              required
            />
          </div>

          <div className="mb-4">
            <input 
              className="shadow-sm appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-turquoise-light" 
              placeholder="Región o Zona de Pesca Principal" 
              value={region} 
              onChange={e => setRegion(e.target.value)}
              required
            />
          </div>

          <div className="mb-4">
            <input 
              className="shadow-sm appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-turquoise-light" 
              placeholder="Tipo de Embarcación" 
              value={embarcacion} 
              onChange={e => setEmbarcacion(e.target.value)}
              required
            />
          </div>

          <div className="mb-6">
            <input 
              className="shadow-sm appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-turquoise-light" 
              placeholder="Número de Licencia de Pesca" 
              value={licencia} 
              onChange={e => setLicencia(e.target.value)}
              required
            />
          </div>

          <button 
            type="submit" 
            className="w-full bg-ocean-blue hover:bg-turquoise-light text-white font-bold py-2 px-4 rounded-md transition-colors"
          >
            Registrarse como Pescador
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegistroPescador;