
import React from 'react';
import { HashRouter, Route, Routes, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import LoginScreen from './screens/auth/LoginScreen';
import RegisterScreen from './screens/auth/RegisterScreen';
import AppNavigator from './navigation/AppNavigator';

const App: React.FC = () => {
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
            <Route path="*" element={<Navigate to="/login" />} />
          </>
        )}
      </Routes>
    </HashRouter>
  );
};

export default App;
