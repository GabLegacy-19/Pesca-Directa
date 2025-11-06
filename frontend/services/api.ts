import { User, UserRole, Product, Order, OrderStatus, Review, CartItem } from '../types';

// MOCK DATABASE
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

export const mockLogin = async (email: string, pass: string, role: UserRole): Promise<User> => {
  await delay(500);
  // Relaxed login logic for easier testing: find user by email only.
  const user = mockUsers.find(u => u.email === email);
  if (user) {
    // In a real app, you'd also verify the password hash and perhaps the role.
    return user;
  }
  throw new Error('Credenciales incorrectas o rol inválido.');
};

export const mockRegister = async (email: string, pass: string, nombre: string, role: UserRole): Promise<User> => {
  await delay(500);
  if (mockUsers.some(u => u.email === email)) {
      throw new Error('El correo ya está registrado.');
  }
  const newUser: User = { id: String(mockUsers.length + 1), email, nombre, role };
  mockUsers.push(newUser);
  return newUser;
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