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

import proyecto.demo.pesca_directa.model.ProductosModel;
import proyecto.demo.pesca_directa.services.ProductosService;

@RestController
@RequestMapping("/api/productos")
@CrossOrigin(origins = "*")
public class ProductosController {

    private final ProductosService productosService;

    @Autowired
    public ProductosController(ProductosService productosService) {
        this.productosService = productosService;
    }

    @GetMapping
    public ResponseEntity<List<ProductosModel>> getAllProductos() {
        List<ProductosModel> productos = productosService.getAllProductos();
        return ResponseEntity.ok(productos);
    }

    @GetMapping("/pescador/{pescadorId}")
    public ResponseEntity<List<ProductosModel>> getProductosByPescador(@PathVariable String pescadorId) {
        List<ProductosModel> productos = productosService.getProductosByPescadorId(pescadorId);
        return ResponseEntity.ok(productos);
    }

    @GetMapping("/estado/{estado}")
    public ResponseEntity<List<ProductosModel>> getProductosByEstado(
            @PathVariable ProductosModel.EstadoProducto estado) {
        List<ProductosModel> productos = productosService.getProductosByEstado(estado);
        return ResponseEntity.ok(productos);
    }

    @PostMapping
    public ResponseEntity<ProductosModel> createProducto(@RequestBody ProductosModel producto) {
        ProductosModel nuevoProducto = productosService.createProducto(producto);
        return ResponseEntity.status(HttpStatus.CREATED).body(nuevoProducto);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ProductosModel> updateProducto(
            @PathVariable String id, 
            @RequestBody ProductosModel producto) {
        try {
            ProductosModel productoActualizado = productosService.updateProducto(id, producto);
            return ResponseEntity.ok(productoActualizado);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProducto(@PathVariable String id) {
        productosService.deleteProducto(id);
        return ResponseEntity.noContent().build();
    }
}