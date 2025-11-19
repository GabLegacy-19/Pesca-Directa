package proyecto.demo.pesca_directa.services;

import java.util.*;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import proyecto.demo.pesca_directa.model.*;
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
    
    // Crear un nuevo pedido
    public PedidosModel crearPedido(PedidosModel pedido) {
        pedido.setEstado("pendiente");
        pedido.setFecha(new Date());
        
        // Guardar el pedido
        PedidosModel pedidoGuardado = pedidosRepository.save(pedido);
        
        // Obtener los pescadores involucrados y crear notificaciones
        Set<UsuariosModel> pescadores = pedido.getProductos().stream()
            .map(item -> item.getProducto().getPescador())
            .collect(Collectors.toSet());
        
        for (UsuariosModel pescador : pescadores) {
            notificacionService.crearNotificacionNuevoPedido(pedidoGuardado, pescador);
        }
        
        return pedidoGuardado;
    }
    
    // Obtener pedidos de un pescador específico
    public List<PedidosModel> obtenerPedidosPorPescador(String pescadorId) {
        return pedidosRepository.findPedidosByPescadorId(pescadorId);
    }
    
    // Obtener pedidos de un pescador por estado
    public List<PedidosModel> obtenerPedidosPorPescadorYEstado(String pescadorId, String estado) {
        return pedidosRepository.findPedidosByPescadorIdAndEstado(pescadorId, estado);
    }
    
    // Actualizar estado del pedido
    public PedidosModel actualizarEstadoPedido(String pedidoId, String nuevoEstado) {
        PedidosModel pedido = pedidosRepository.findById(pedidoId)
            .orElseThrow(() -> new RuntimeException("Pedido no encontrado"));
        
        pedido.setEstado(nuevoEstado);
        return pedidosRepository.save(pedido);
    }
    
    // Obtener todos los pedidos
    public List<PedidosModel> obtenerTodosPedidos() {
        return pedidosRepository.findAll();
    }
    
    // Obtener pedidos por cliente
    public List<PedidosModel> obtenerPedidosPorCliente(String clienteId) {
        UsuariosModel cliente = usuariosRepository.findById(clienteId)
            .orElseThrow(() -> new RuntimeException("Cliente no encontrado"));
        return pedidosRepository.findByCliente(cliente);
    }
}