package proyecto.demo.pesca_directa.services;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import proyecto.demo.pesca_directa.model.CarritoModel;
import proyecto.demo.pesca_directa.model.ItemPedidoModel;
import proyecto.demo.pesca_directa.model.ProductosModel;
import proyecto.demo.pesca_directa.model.UsuariosModel;
import proyecto.demo.pesca_directa.repository.CarritoRepository;
import proyecto.demo.pesca_directa.repository.ProductoRepository;
import proyecto.demo.pesca_directa.repository.UsuariosRepository;

@Service
public class CarritoService {
    
    @Autowired
    private CarritoRepository carritoRepository;
    
    @Autowired
    private ProductoRepository productoRepository;
    
    @Autowired
    private UsuariosRepository usuariosRepository;
    
    // Obtener o crear carrito del cliente
    public CarritoModel obtenerCarrito(String clienteId) {
        UsuariosModel cliente = usuariosRepository.findById(clienteId)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Cliente no encontrado"));
        
        Optional<CarritoModel> carritoExistente = carritoRepository.findByCliente(cliente);
        
        if (carritoExistente.isPresent()) {
            return carritoExistente.get();
        }
        
        // Crear nuevo carrito si no existe
        CarritoModel nuevoCarrito = new CarritoModel();
        nuevoCarrito.setCliente(cliente);
        return carritoRepository.save(nuevoCarrito);
    }
    
    // Agregar producto al carrito
    public CarritoModel agregarProducto(String clienteId, String productoId, Integer cantidad) {
        if (cantidad <= 0) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Cantidad debe ser mayor a 0");
        }
        
        CarritoModel carrito = obtenerCarrito(clienteId);
        
        ProductosModel producto = productoRepository.findById(productoId)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Producto no encontrado"));
        
        // Validar stock disponible
        if (producto.getCantidadDisponible() < cantidad) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, 
                "Stock insuficiente. Disponible: " + producto.getCantidadDisponible());
        }
        
        // Verificar si el producto ya está en el carrito
        boolean productoExiste = false;
        for (ItemPedidoModel item : carrito.getItems()) {
            if (item.getProducto().getId().equals(productoId)) {
                // Actualizar cantidad
                int nuevaCantidad = item.getCantidad() + cantidad;
                if (producto.getCantidadDisponible() < nuevaCantidad) {
                    throw new ResponseStatusException(HttpStatus.BAD_REQUEST, 
                        "Stock insuficiente. Disponible: " + producto.getCantidadDisponible());
                }
                item.setCantidad(nuevaCantidad);
                item.setSubtotal(item.getPrecioUnitario() * nuevaCantidad);
                productoExiste = true;
                break;
            }
        }
        
        // Si no existe, agregar nuevo item
        if (!productoExiste) {
            ItemPedidoModel nuevoItem = new ItemPedidoModel(producto, cantidad);
            carrito.agregarItem(nuevoItem);
        }
        
        carrito.calcularTotal();
        return carritoRepository.save(carrito);
    }
    
    // Eliminar producto del carrito
    public CarritoModel eliminarProducto(String clienteId, String productoId) {
        CarritoModel carrito = obtenerCarrito(clienteId);
        
        carrito.getItems().removeIf(item -> item.getProducto().getId().equals(productoId));
        carrito.calcularTotal();
        
        return carritoRepository.save(carrito);
    }
    
    // Actualizar cantidad de un producto
    public CarritoModel actualizarCantidad(String clienteId, String productoId, Integer nuevaCantidad) {
        if (nuevaCantidad <= 0) {
            return eliminarProducto(clienteId, productoId);
        }
        
        CarritoModel carrito = obtenerCarrito(clienteId);
        
        ProductosModel producto = productoRepository.findById(productoId)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Producto no encontrado"));
        
        if (producto.getCantidadDisponible() < nuevaCantidad) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, 
                "Stock insuficiente. Disponible: " + producto.getCantidadDisponible());
        }
        
        for (ItemPedidoModel item : carrito.getItems()) {
            if (item.getProducto().getId().equals(productoId)) {
                item.setCantidad(nuevaCantidad);
                item.setSubtotal(item.getPrecioUnitario() * nuevaCantidad);
                break;
            }
        }
        
        carrito.calcularTotal();
        return carritoRepository.save(carrito);
    }
    
    // Vaciar carrito
    public void vaciarCarrito(String clienteId) {
        CarritoModel carrito = obtenerCarrito(clienteId);
        carrito.getItems().clear();
        carrito.setTotal(0.0);
        carritoRepository.save(carrito);
    }
}
