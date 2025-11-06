
export enum UserRole {
  CLIENTE = 'cliente',
  PESCADOR = 'pescador',
}

export interface User {
  id: string;
  email: string;
  role: UserRole;
  nombre: string;
  telefono?: string;
  ubicacion?: string;
  experiencia?: string;
}

export interface Product {
  id: string;
  nombre: string;
  especie: string;
  descripcion: string;
  precio: number;
  peso_kg: number;
  foto_url: string;
  estado: 'Disponible' | 'Agotado';
  fecha_publicacion: string;
  pescadorId: string;
  pescadorNombre: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export enum OrderStatus {
  PENDIENTE = 'Pendiente',
  EN_CAMINO = 'En Camino',
  ENTREGADO = 'Entregado',
  CANCELADO = 'Cancelado',
}

export interface Order {
  id: string;
  clienteId: string;
  fecha: string;
  total: number;
  estado: OrderStatus;
  items: {
    productoId: string;
    nombre: string;
    cantidad: number;
    precio: number;
  }[];
}

export interface Review {
  id: string;
  productoId: string;
  clienteId: string;
  clienteNombre: string;
  calificacion: number;
  comentario: string;
  fecha: string;
}

export interface Recipe {
  titulo: string;
  descripcion: string;
  ingredientes: string[];
  tiempo_preparacion: number;
  dificultad: 'Fácil' | 'Media' | 'Difícil';
}
