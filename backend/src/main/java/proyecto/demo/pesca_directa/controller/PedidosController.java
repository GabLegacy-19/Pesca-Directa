package proyecto.demo.pesca_directa.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import proyecto.demo.pesca_directa.model.PedidosModel;
import proyecto.demo.pesca_directa.services.PedidosService;

@RestController
@RequestMapping("/api/pedidos")
@CrossOrigin(origins = "*")
public class PedidosController {
    
    @Autowired
    private PedidosService pedidosService;
    
    // Crear pedido desde el carrito
    @PostMapping("/crear-desde-carrito/{clienteId}")
    public ResponseEntity<PedidosModel> crearPedidoDesdeCarrito(@PathVariable String clienteId) {
        PedidosModel pedido = pedidosService.crearPedidoDesdeCarrito(clienteId);
        return ResponseEntity.status(HttpStatus.CREATED).body(pedido);
    }
    
    // Obtener todos los pedidos
    @GetMapping
    public ResponseEntity<List<PedidosModel>> obtenerTodosPedidos() {
        List<PedidosModel> pedidos = pedidosService.obtenerTodosPedidos();
        return ResponseEntity.ok(pedidos);
    }
    
    // Obtener pedidos de un pescador
    @GetMapping("/pescador/{pescadorId}")
    public ResponseEntity<List<PedidosModel>> obtenerPedidosPorPescador(@PathVariable String pescadorId) {
        List<PedidosModel> pedidos = pedidosService.obtenerPedidosPorPescador(pescadorId);
        return ResponseEntity.ok(pedidos);
    }
    
    // Obtener pedidos de un pescador por estado
    @GetMapping("/pescador/{pescadorId}/estado/{estado}")
    public ResponseEntity<List<PedidosModel>> obtenerPedidosPorPescadorYEstado(
            @PathVariable String pescadorId, 
            @PathVariable String estado) {
        List<PedidosModel> pedidos = pedidosService.obtenerPedidosPorPescadorYEstado(pescadorId, estado);
        return ResponseEntity.ok(pedidos);
    }
    
    // Actualizar estado del pedido
    @PutMapping("/{pedidoId}/estado")
    public ResponseEntity<PedidosModel> actualizarEstado(
            @PathVariable String pedidoId, 
            @RequestParam String nuevoEstado,
            @RequestParam String pescadorId) {
        PedidosModel pedido = pedidosService.actualizarEstadoPedido(pedidoId, nuevoEstado, pescadorId);
        return ResponseEntity.ok(pedido);
    }
    
    // Obtener pedidos por cliente
    @GetMapping("/cliente/{clienteId}")
    public ResponseEntity<List<PedidosModel>> obtenerPedidosPorCliente(@PathVariable String clienteId) {
        List<PedidosModel> pedidos = pedidosService.obtenerPedidosPorCliente(clienteId);
        return ResponseEntity.ok(pedidos);
    }
}