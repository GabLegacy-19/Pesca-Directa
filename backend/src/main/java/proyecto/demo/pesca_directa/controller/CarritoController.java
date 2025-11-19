package proyecto.demo.pesca_directa.controller;

import org.springframework.beans.factory.annotation.Autowired;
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

import proyecto.demo.pesca_directa.model.CarritoModel;
import proyecto.demo.pesca_directa.services.CarritoService;

@RestController
@RequestMapping("/api/carrito")
@CrossOrigin(origins = "*")
public class CarritoController {
    
    @Autowired
    private CarritoService carritoService;
    
    // Obtener carrito del cliente
    @GetMapping("/cliente/{clienteId}")
    public ResponseEntity<CarritoModel> obtenerCarrito(@PathVariable String clienteId) {
        CarritoModel carrito = carritoService.obtenerCarrito(clienteId);
        return ResponseEntity.ok(carrito);
    }
    
    // Agregar producto al carrito
    @PostMapping("/cliente/{clienteId}/producto/{productoId}")
    public ResponseEntity<CarritoModel> agregarProducto(
            @PathVariable String clienteId,
            @PathVariable String productoId,
            @RequestBody CantidadRequest request) {
        CarritoModel carrito = carritoService.agregarProducto(clienteId, productoId, request.getCantidad());
        return ResponseEntity.ok(carrito);
    }
    
    // Actualizar cantidad de un producto
    @PutMapping("/cliente/{clienteId}/producto/{productoId}")
    public ResponseEntity<CarritoModel> actualizarCantidad(
            @PathVariable String clienteId,
            @PathVariable String productoId,
            @RequestBody CantidadRequest request) {
        CarritoModel carrito = carritoService.actualizarCantidad(clienteId, productoId, request.getCantidad());
        return ResponseEntity.ok(carrito);
    }
    
    // Eliminar producto del carrito
    @DeleteMapping("/cliente/{clienteId}/producto/{productoId}")
    public ResponseEntity<CarritoModel> eliminarProducto(
            @PathVariable String clienteId,
            @PathVariable String productoId) {
        CarritoModel carrito = carritoService.eliminarProducto(clienteId, productoId);
        return ResponseEntity.ok(carrito);
    }
    
    // Vaciar carrito
    @DeleteMapping("/cliente/{clienteId}")
    public ResponseEntity<String> vaciarCarrito(@PathVariable String clienteId) {
        carritoService.vaciarCarrito(clienteId);
        return ResponseEntity.ok("Carrito vaciado exitosamente");
    }
    
    // Clase interna para el request de cantidad
    static class CantidadRequest {
        private Integer cantidad;
        
        public Integer getCantidad() {
            return cantidad;
        }
        
        public void setCantidad(Integer cantidad) {
            this.cantidad = cantidad;
        }
    }
}
