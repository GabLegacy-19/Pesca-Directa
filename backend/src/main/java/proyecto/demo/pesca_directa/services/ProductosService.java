package proyecto.demo.pesca_directa.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import proyecto.demo.pesca_directa.model.ProductosModel;
import proyecto.demo.pesca_directa.model.UsuariosModel;
import proyecto.demo.pesca_directa.repository.ProductoRepository;
import proyecto.demo.pesca_directa.repository.UsuariosRepository;

@Service
public class ProductosService {
    private final ProductoRepository productoRepository;
    
    @Autowired
    private UsuariosRepository usuariosRepository;

    @Autowired
    public ProductosService(ProductoRepository productoRepository) {
        this.productoRepository = productoRepository;
    }

    public List<ProductosModel> getAllProductos() {
        return productoRepository.findAll();
    }

    public List<ProductosModel> getProductosByPescadorId(String pescadorId) {
        return productoRepository.findByPescadorId(pescadorId);
    }

    public List<ProductosModel> getProductosByEstado(ProductosModel.EstadoProducto estado) {
        return productoRepository.findByEstado(estado);
    }

    public ProductosModel createProducto(ProductosModel producto) {
        return productoRepository.save(producto);
    }   

    public ProductosModel updateProducto(String id, ProductosModel productos){
        ProductosModel existeProducto = productoRepository.findById(id)
            .orElseThrow(() -> new IllegalArgumentException("Producto no encontrado con id: " + id));
        
        productos.setId(existeProducto.getId());
        return productoRepository.save(productos);
    }
    
    public void deleteProducto(String id) {
        productoRepository.deleteById(id);
    }

    // NUEVO: Publicar producto (solo pescadores)
    public ProductosModel publicarProducto(ProductosModel producto, String pescadorId) {
        // Validar que el usuario sea pescador
        UsuariosModel pescador = usuariosRepository.findById(pescadorId)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Pescador no encontrado"));
        
        if (!"PESCADOR".equals(pescador.getRol())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Solo los pescadores pueden publicar productos");
        }

        // Validar campos requeridos
        if (producto.getCantidadDisponible() == null || producto.getCantidadDisponible() <= 0) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Cantidad disponible debe ser mayor a 0");
        }

        producto.setPescador(pescador);
        producto.setEstado(ProductosModel.EstadoProducto.DISPONIBLE);
        
        return productoRepository.save(producto);
    }

    // NUEVO: Actualizar producto (solo el dueño)
    public ProductosModel actualizarProducto(String productoId, ProductosModel cambios, String pescadorId) {
        ProductosModel productoExistente = productoRepository.findById(productoId)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Producto no encontrado"));

        // Verificar que el pescador sea el dueño del producto
        if (!productoExistente.getPescador().getId().equals(pescadorId)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "No tienes permiso para editar este producto");
        }

        // Actualizar solo campos permitidos
        if (cambios.getNombre() != null) productoExistente.setNombre(cambios.getNombre());
        if (cambios.getDescripcion() != null) productoExistente.setDescripcion(cambios.getDescripcion());
        if (cambios.getPrecio() != null) productoExistente.setPrecio(cambios.getPrecio());
        if (cambios.getCantidadDisponible() != null) {
            productoExistente.setCantidadDisponible(cambios.getCantidadDisponible());
            // Actualizar estado según disponibilidad
            if (cambios.getCantidadDisponible() == 0) {
                productoExistente.setEstado(ProductosModel.EstadoProducto.AGOTADO);
            } else {
                productoExistente.setEstado(ProductosModel.EstadoProducto.DISPONIBLE);
            }
        }
        if (cambios.getFotoUrl() != null) productoExistente.setFotoUrl(cambios.getFotoUrl());

        return productoRepository.save(productoExistente);
    }

    // NUEVO: Reducir stock al confirmar pedido
    public void reducirStock(String productoId, Integer cantidad) {
        ProductosModel producto = productoRepository.findById(productoId)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Producto no encontrado"));

        if (producto.getCantidadDisponible() < cantidad) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, 
                "Stock insuficiente. Disponible: " + producto.getCantidadDisponible());
        }

        producto.setCantidadDisponible(producto.getCantidadDisponible() - cantidad);
        
        if (producto.getCantidadDisponible() == 0) {
            producto.setEstado(ProductosModel.EstadoProducto.AGOTADO);
        }

        productoRepository.save(producto);
    }

    // NUEVO: Obtener productos disponibles del catálogo
    public List<ProductosModel> obtenerProductosDisponibles() {
        return productoRepository.findByEstadoOrderByFechaPublicacionDesc(
            ProductosModel.EstadoProducto.DISPONIBLE
        );
    }

    // NUEVO: Buscar productos por especie
    public List<ProductosModel> buscarPorEspecie(String especie) {
        return productoRepository.findByEspecieContainingIgnoreCaseAndEstado(
            especie, 
            ProductosModel.EstadoProducto.DISPONIBLE
        );
    }
}
