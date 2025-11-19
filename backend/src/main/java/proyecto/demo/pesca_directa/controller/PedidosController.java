package proyecto.demo.pesca_directa.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import proyecto.demo.pesca_directa.model.PedidosModel;
import proyecto.demo.pesca_directa.services.PedidosService;

@RestController
@RequestMapping("/api/pedidos")
@CrossOrigin(origins = "*")
public class PedidosController {
    
    @Autowired
    private PedidosService pedidosService;
    
    // Crear nuevo pedido
    @PostMapping
    public ResponseEntity<PedidosModel> crearPedido(@RequestBody PedidosModel pedido) {
        PedidosModel nuevoPedido = pedidosService.crearPedido(pedido);
        return ResponseEntity.ok(nuevoPedido);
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
            @RequestBody EstadoRequest estadoRequest) {
        PedidosModel pedido = pedidosService.actualizarEstadoPedido(pedidoId, estadoRequest.getEstado());
        return ResponseEntity.ok(pedido);
    }
    
    // Obtener pedidos por cliente
    @GetMapping("/cliente/{clienteId}")
    public ResponseEntity<List<PedidosModel>> obtenerPedidosPorCliente(@PathVariable String clienteId) {
        List<PedidosModel> pedidos = pedidosService.obtenerPedidosPorCliente(clienteId);
        return ResponseEntity.ok(pedidos);
    }
    
    // Clase interna para el request de estado
    static class EstadoRequest {
        private String estado;
        
        public String getEstado() {
            return estado;
        }
        
        public void setEstado(String estado) {
            this.estado = estado;
        }
    }
}