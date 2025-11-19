package proyecto.demo.pesca_directa.services;

import java.util.Date;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import proyecto.demo.pesca_directa.model.CarritoModel;
import proyecto.demo.pesca_directa.model.ItemPedidoModel;
import proyecto.demo.pesca_directa.model.PedidosModel;
import proyecto.demo.pesca_directa.model.UsuariosModel;
import proyecto.demo.pesca_directa.repository.PedidosRepository;
import proyecto.demo.pesca_directa.repository.UsuariosRepository;

@Service
public class PedidosService {
    
    @Autowired
    private PedidosRepository pedidosRepository;
    
    @Autowired
    private NotificacionService notificacionService;
    
    @Autowired
    private UsuariosRepository usuariosRepository;
    
    @Autowired
    private ProductosService productosService;
    
    @Autowired
    private CarritoService carritoService;
    
    // Crear pedido desde el carrito
    public PedidosModel crearPedidoDesdeCarrito(String clienteId) {
        CarritoModel carrito = carritoService.obtenerCarrito(clienteId);
        
        if (carrito.getItems().isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "El carrito está vacío");
        }
        
        // Crear el pedido
        PedidosModel pedido = new PedidosModel();
        pedido.setCliente(carrito.getCliente());
        pedido.setProductos(carrito.getItems());
        pedido.setTotal(carrito.getTotal());
        pedido.setEstado(PedidosModel.EstadoPedido.PENDIENTE);
        pedido.setFecha(new Date());
        
        // Reducir stock de productos
        for (ItemPedidoModel item : carrito.getItems()) {
            productosService.reducirStock(item.getProducto().getId(), item.getCantidad());
        }
        
        // Guardar el pedido
        PedidosModel pedidoGuardado = pedidosRepository.save(pedido);
        
        // Obtener los pescadores involucrados y crear notificaciones
        Set<UsuariosModel> pescadores = pedido.getProductos().stream()
            .map(item -> item.getProducto().getPescador())
            .collect(Collectors.toSet());
        
        for (UsuariosModel pescador : pescadores) {
            notificacionService.crearNotificacionNuevoPedido(pedidoGuardado, pescador);
        }
        
        // Vaciar el carrito
        carritoService.vaciarCarrito(clienteId);
        
        return pedidoGuardado;
    }
    
    // Obtener pedidos de un pescador específico
    public List<PedidosModel> obtenerPedidosPorPescador(String pescadorId) {
        return pedidosRepository.findPedidosByPescadorId(pescadorId);
    }
    
    // Usar estado.name() en lugar de estado.getValor()
    public List<PedidosModel> obtenerPedidosPorPescadorYEstado(String pescadorId, PedidosModel.EstadoPedido estado) {
        return pedidosRepository.findPedidosByPescadorIdAndEstado(pescadorId, estado.name());
    }
    
    // Sobrecarga para String
    public List<PedidosModel> obtenerPedidosPorPescadorYEstado(String pescadorId, String estadoStr) {
        return pedidosRepository.findPedidosByPescadorIdAndEstado(pescadorId, estadoStr.toUpperCase());
    }
    
    // Actualizar estado del pedido
    public PedidosModel actualizarEstadoPedido(String pedidoId, PedidosModel.EstadoPedido nuevoEstado, String pescadorId) {
        PedidosModel pedido = pedidosRepository.findById(pedidoId)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Pedido no encontrado"));
        
        // Verificar que el pescador tenga productos en este pedido
        boolean tieneProductos = pedido.getProductos().stream()
            .anyMatch(item -> item.getProducto().getPescador().getId().equals(pescadorId));
        
        if (!tieneProductos) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "No tienes permiso para actualizar este pedido");
        }
        
        pedido.setEstado(nuevoEstado);
        return pedidosRepository.save(pedido);
    }
    
    // Sobrecarga para aceptar String y convertirlo a enum
    public PedidosModel actualizarEstadoPedido(String pedidoId, String nuevoEstadoStr, String pescadorId) {
        PedidosModel.EstadoPedido nuevoEstado;
        try {
            nuevoEstado = PedidosModel.EstadoPedido.valueOf(nuevoEstadoStr.toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, 
                "Estado inválido. Valores permitidos: PENDIENTE, ENVIADO, ENTREGADO, CANCELADO");
        }
        return actualizarEstadoPedido(pedidoId, nuevoEstado, pescadorId);
    }
    
    // Obtener todos los pedidos
    public List<PedidosModel> obtenerTodosPedidos() {
        return pedidosRepository.findAll();
    }
    
    // Obtener pedidos por cliente
    public List<PedidosModel> obtenerPedidosPorCliente(String clienteId) {
        UsuariosModel cliente = usuariosRepository.findById(clienteId)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Cliente no encontrado"));
        return pedidosRepository.findByCliente(cliente);
    }
}