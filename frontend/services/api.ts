import { User, UserRole, Product, Order, OrderStatus, Review, CartItem } from '../types';

// Configuración de la API
const API_BASE_URL = 'http://localhost:8080/api';

// MOCK DATABASE (mantener para productos/pedidos por ahora)
const mockUsers: User[] = [
  { id: '1', email: 'cliente@test.com', role: UserRole.CLIENTE, nombre: 'Juan Cliente', telefono: '123456789', ubicacion: 'Lima, Peru' },
  { id: '2', email: 'pescador@test.com', role: UserRole.PESCADOR, nombre: 'Pedro Pescador', telefono: '987654321', ubicacion: 'Callao, Peru', experiencia: '15 años en alta mar' },
];

const mockProducts: Product[] = [
    { id: 'p1', nombre: 'Corvina Fresca', especie: 'Corvina', descripcion: 'Capturada en la madrugada, ideal para ceviche.', precio: 25.50, peso_kg: 1, foto_url: 'https://picsum.photos/seed/corvina/400/300', estado: 'Disponible', fecha_publicacion: '2023-10-27T10:00:00Z', pescadorId: '2', pescadorNombre: 'Pedro Pescador' },
    { id: 'p2', nombre: 'Lenguado del Día', especie: 'Lenguado', descripcion: 'Fresco y de carne blanca, perfecto para la plancha.', precio: 35.00, peso_kg: 1.2, foto_url: 'https://picsum.photos/seed/lenguado/400/300', estado: 'Disponible', fecha_publicacion: '2023-10-27T09:00:00Z', pescadorId: '2', pescadorNombre: 'Pedro Pescador' },
    { id: 'p3', nombre: 'Bonito Entero', especie: 'Bonito', descripcion: 'Excelente para guisos y sudados.', precio: 15.00, peso_kg: 2, foto_url: 'https://picsum.photos/seed/bonito/400/300', estado: 'Agotado', fecha_publicacion: '2023-10-26T15:00:00Z', pescadorId: '2', pescadorNombre: 'Pedro Pescador' },
];

const mockOrders: Order[] = [
    { id: 'o1', clienteId: '1', fecha: '2023-10-26T14:00:00Z', total: 60.50, estado: OrderStatus.ENTREGADO, items: [
        { productoId: 'p1', nombre: 'Corvina Fresca', cantidad: 1, precio: 25.50},
        { productoId: 'p2', nombre: 'Lenguado del Día', cantidad: 1, precio: 35.00},
    ]},
];

const mockReviews: Review[] = [
    { id: 'r1', productoId: 'p1', clienteId: '1', clienteNombre: 'Juan Cliente', calificacion: 5, comentario: '¡El pescado más fresco que he probado! El ceviche quedó espectacular.', fecha: '2023-10-26T18:00:00Z'},
];


// MOCK API FUNCTIONS
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

// Función de login REAL conectada al backend
export const mockLogin = async (email: string, pass: string, role: UserRole): Promise<User> => {
  try {
    const response = await fetch(`${API_BASE_URL}/usuarios/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        correo: email,
        password: pass,
        rol: role.toLowerCase(), // Convertir a minúscula para coincidir con el backend
      }),
    });

    if (!response.ok) {
      throw new Error('Credenciales incorrectas o rol inválido.');
    }

    const usuario = await response.json();
    
    // Mapear el objeto del backend al formato del frontend
    return {
      id: usuario.id,
      email: usuario.correo,
      nombre: usuario.nombre,
      role: usuario.rol === 'pescador' ? UserRole.PESCADOR : UserRole.CLIENTE,
      telefono: usuario.telefono,
      ubicacion: usuario.ubicacion,
      experiencia: usuario.experiencia ? `${usuario.experiencia} años` : undefined,
    };
  } catch (error) {
    console.error('Error en login:', error);
    throw new Error('Credenciales incorrectas o rol inválido.');
  }
};

// Función de registro REAL conectada al backend
export const mockRegister = async (email: string, pass: string, nombre: string, role: UserRole, telefono: string, ubicacion: string, distrito: string): Promise<User> => {
  try {
    // Primero verificar si el correo ya existe
    const existsResponse = await fetch(`${API_BASE_URL}/usuarios/exists/${encodeURIComponent(email)}`);
    const exists = await existsResponse.json();
    
    if (exists) {
      throw new Error('El correo ya está registrado.');
    }

    // Crear el nuevo usuario
    const response = await fetch(`${API_BASE_URL}/usuarios`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        nombre: nombre,
        correo: email,
        password: pass,
        rol: role.toLowerCase(),
        fechaRegistro: new Date().toISOString().split('T')[0],
      }),
    });

    if (!response.ok) {
      throw new Error('Error al registrar el usuario.');
    }

    const usuario = await response.json();

    // Mapear el objeto del backend al formato del frontend
    return {
      id: usuario.id,
      email: usuario.correo,
      nombre: usuario.nombre,
      role: usuario.rol === 'pescador' ? UserRole.PESCADOR : UserRole.CLIENTE,
      telefono: usuario.telefono,
      ubicacion: usuario.ubicacion,
      experiencia: usuario.experiencia ? `${usuario.experiencia} años` : undefined,
    };
  } catch (error: any) {
    console.error('Error en registro:', error);
    throw error;
  }
};

export const getProducts = async (): Promise<Product[]> => {
    await delay(500);
    return mockProducts;
};

export const getProductById = async (id: string): Promise<Product | undefined> => {
    await delay(300);
    return mockProducts.find(p => p.id === id);
}

export const getReviewsForProduct = async(productId: string): Promise<Review[]> => {
    await delay(400);
    return mockReviews.filter(r => r.productoId === productId);
}

export const getOrdersForUser = async (userId: string, role: UserRole): Promise<Order[]> => {
    await delay(600);
    if (role === UserRole.CLIENTE) {
        return mockOrders.filter(o => o.clienteId === userId);
    }
    // Pescador sees orders with his products
    const fishermanProductIds = mockProducts.filter(p => p.pescadorId === userId).map(p => p.id);
    return mockOrders.filter(o => o.items.some(item => fishermanProductIds.includes(item.productoId)));
};

// Fix: Implement and export createOrder function to resolve import error.
export const createOrder = async (clienteId: string, cart: CartItem[], total: number): Promise<Order> => {
    await delay(700);
    const newOrder: Order = {
        id: `o${mockOrders.length + 1}`,
        clienteId: clienteId,
        fecha: new Date().toISOString(),
        total: total,
        estado: OrderStatus.PENDIENTE,
        items: cart.map(item => ({
            productoId: item.product.id,
            nombre: item.product.nombre,
            cantidad: item.quantity,
            precio: item.product.precio,
        })),
    };
    mockOrders.push(newOrder);
    return newOrder;
};

console.log("Mock API service loaded.");