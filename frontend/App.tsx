import React, { useEffect } from 'react';
import { HashRouter, Route, Routes, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import LoginScreen from './screens/auth/LoginScreen';
import RegisterScreen from './screens/auth/RegisterScreen';
import AppNavigator from './navigation/AppNavigator';
import RegistroPescador from './screens/main/pescador/RegistroPescador';
import InicioPescador from './screens/main/pescador/InicioPescador';
import PublicacionPescador from './screens/main/pescador/PublicacionPescador';
import ProductoPescador from './screens/main/pescador/ProductoPescador';
import HistorialPescador from './screens/main/pescador/HistorialPescador';
import PerfilPescador from './screens/main/pescador/PerfilPescador';

const App: React.FC = () => {
  useEffect(() => {
    const pescadoresGuardados = localStorage.getItem('pescadores');
    if (!pescadoresGuardados) {
      const pescadoresPrueba = [
        {
          id: "1",
          nombre: "Juan Pérez",
          correo: "juan.pescador@example.com",
          password: "password123",
          telefono: "+51 987654321",
          region: "Callao - Zona Norte",
          embarcacion: "Lancha artesanal 25 pies",
          licencia: "PESCA-2024-001234",
          rol: "PESCADOR",
          fechaRegistro: new Date().toISOString()
        }
      ];
      localStorage.setItem('pescadores', JSON.stringify(pescadoresPrueba));
      console.log('Usuario pescador de prueba creado:', pescadoresPrueba[0]);
    }
  }, []);

  return (
    <AuthProvider>
      <CartProvider>
        <div className="bg-gray-100 min-h-screen font-sans">
          <div className="max-w-md mx-auto bg-white min-h-screen shadow-2xl flex flex-col">
            <AppRoutes />
          </div>
        </div>
      </CartProvider>
    </AuthProvider>
  );
};

const AppRoutes: React.FC = () => {
  const { user } = useAuth();

  return (
    <HashRouter>
      <Routes>
        {user ? (
          <>
            <Route path="/app/*" element={<AppNavigator />} />
            <Route path="*" element={<Navigate to="/app/home" />} />
          </>
        ) : (
          <>
            <Route path="/login" element={<LoginScreen />} />
            <Route path="/register" element={<RegisterScreen />} />
            <Route path="/registro-pescador" element={<RegistroPescador />} />
            <Route path="/inicio-pescador" element={<InicioPescador />} />
            <Route path="/publicacion-pescador" element={<PublicacionPescador />} />
            <Route path="/productos-pescador" element={<ProductoPescador />} />
            <Route path="/historial-pescador" element={<HistorialPescador />} />
            <Route path="/perfil-pescador" element={<PerfilPescador />} />
            <Route path="*" element={<Navigate to="/login" />} />
          </>
        )}
      </Routes>
    </HashRouter>
  );
};

export default App;
