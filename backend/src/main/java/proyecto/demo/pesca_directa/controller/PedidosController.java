package proyecto.demo.pesca_directa.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import proyecto.demo.pesca_directa.model.PedidosModel;
import proyecto.demo.pesca_directa.services.PedidosService;

@RestController
@RequestMapping("/api/pedidos")
@CrossOrigin(origins = "*")
public class PedidosController {

    private final PedidosService pedidosService;

    @Autowired
    public PedidosController(PedidosService pedidosService) {
        this.pedidosService = pedidosService;
    }

    @GetMapping
    public ResponseEntity<List<PedidosModel>> getAllPedidos() {
        return ResponseEntity.ok(pedidosService.getAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<PedidosModel> getPedidoById(@PathVariable String id) {
        return pedidosService.getById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/pedidoID/{pedidoID}")
    public ResponseEntity<List<PedidosModel>> getPedidosByPedidoID(@PathVariable String pedidoID) {
        List<PedidosModel> pedidos = pedidosService.findByPedidoID(pedidoID);
        return ResponseEntity.ok(pedidos);
    }

    @GetMapping("/cliente/{clienteId}")
    public ResponseEntity<List<PedidosModel>> getPedidosByCliente(@PathVariable String clienteId) {
        List<PedidosModel> pedidos = pedidosService.findByClienteId(clienteId);
        return ResponseEntity.ok(pedidos);
    }

    @GetMapping("/estado/{estado}")
    public ResponseEntity<List<PedidosModel>> getPedidosByEstado(@PathVariable String estado) {
        List<PedidosModel> pedidos = pedidosService.findByEstado(estado);
        return ResponseEntity.ok(pedidos);
    }

    @PostMapping
    public ResponseEntity<PedidosModel> createPedido(@RequestBody PedidosModel pedido) {
        PedidosModel nuevoPedido = pedidosService.create(pedido);
        return ResponseEntity.status(HttpStatus.CREATED).body(nuevoPedido);
    }

    @PutMapping("/{id}")
    public ResponseEntity<PedidosModel> updatePedido(
            @PathVariable String id,
            @RequestBody PedidosModel pedido) {
        try {
            PedidosModel pedidoActualizado = pedidosService.update(id, pedido);
            return ResponseEntity.ok(pedidoActualizado);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePedido(@PathVariable String id) {
        pedidosService.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}