
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import HomeScreen from '../screens/main/HomeScreen';
import ProductsScreen from '../screens/main/ProductsScreen';
import ProductDetailScreen from '../screens/main/ProductDetailScreen';
import RecipesScreen from '../screens/main/RecipesScreen';
import OrdersScreen from '../screens/main/OrdersScreen';
import ProfileScreen from '../screens/main/ProfileScreen';
import CartScreen from '../screens/main/CartScreen';

const AppNavigator: React.FC = () => {
  return (
    <div className="flex flex-col h-full">
      <main className="flex-grow pb-16 overflow-y-auto">
        <Routes>
          <Route path="home" element={<HomeScreen />} />
          <Route path="productos" element={<ProductsScreen />} />
          <Route path="productos/:id" element={<ProductDetailScreen />} />
          <Route path="recetas" element={<RecipesScreen />} />
          <Route path="pedidos" element={<OrdersScreen />} />
          <Route path="perfil" element={<ProfileScreen />} />
          <Route path="carrito" element={<CartScreen />} />
          <Route path="*" element={<Navigate to="home" />} />
        </Routes>
      </main>
      <BottomNav />
    </div>
  );
};

export default AppNavigator;
