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
import org.springframework.web.bind.annotation.RequestParam;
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

    // Obtener todos los productos
    @GetMapping
    public ResponseEntity<List<ProductosModel>> getAllProductos() {
        List<ProductosModel> productos = productosService.getAllProductos();
        return ResponseEntity.ok(productos);
    }

    // Obtener productos disponibles del catálogo
    @GetMapping("/disponibles")
    public ResponseEntity<List<ProductosModel>> getProductosDisponibles() {
        List<ProductosModel> productos = productosService.obtenerProductosDisponibles();
        return ResponseEntity.ok(productos);
    }

    // Buscar productos por especie
    @GetMapping("/buscar")
    public ResponseEntity<List<ProductosModel>> buscarPorEspecie(@RequestParam String especie) {
        List<ProductosModel> productos = productosService.buscarPorEspecie(especie);
        return ResponseEntity.ok(productos);
    }

    // Obtener productos de un pescador
    @GetMapping("/pescador/{pescadorId}")
    public ResponseEntity<List<ProductosModel>> getProductosByPescador(@PathVariable String pescadorId) {
        List<ProductosModel> productos = productosService.getProductosByPescadorId(pescadorId);
        return ResponseEntity.ok(productos);
    }

    // Obtener productos por estado
    @GetMapping("/estado/{estado}")
    public ResponseEntity<List<ProductosModel>> getProductosByEstado(
            @PathVariable ProductosModel.EstadoProducto estado) {
        List<ProductosModel> productos = productosService.getProductosByEstado(estado);
        return ResponseEntity.ok(productos);
    }

    // Publicar producto (solo pescadores)
    @PostMapping("/publicar")
    public ResponseEntity<ProductosModel> publicarProducto(
            @RequestBody ProductosModel producto,
            @RequestParam String pescadorId) {
        ProductosModel nuevoProducto = productosService.publicarProducto(producto, pescadorId);
        return ResponseEntity.status(HttpStatus.CREATED).body(nuevoProducto);
    }

    // Actualizar producto (solo el dueño)
    @PutMapping("/{productoId}")
    public ResponseEntity<ProductosModel> actualizarProducto(
            @PathVariable String productoId,
            @RequestBody ProductosModel cambios,
            @RequestParam String pescadorId) {
        ProductosModel productoActualizado = productosService.actualizarProducto(productoId, cambios, pescadorId);
        return ResponseEntity.ok(productoActualizado);
    }

    // Eliminar producto
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProducto(@PathVariable String id) {
        productosService.deleteProducto(id);
        return ResponseEntity.noContent().build();
    }
}