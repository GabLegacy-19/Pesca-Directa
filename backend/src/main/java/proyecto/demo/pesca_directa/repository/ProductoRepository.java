package proyecto.demo.pesca_directa.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import proyecto.demo.pesca_directa.model.ProductosModel;

public interface ProductoRepository extends MongoRepository<ProductosModel, String> {
    List<ProductosModel> findByPescadorId(String pescadorId);
    List<ProductosModel> findByEstado(ProductosModel.EstadoProducto estado);
    
    // NUEVO: Para filtrar productos del pescador por estado
    List<ProductosModel> findByPescadorIdAndEstado(String pescadorId, ProductosModel.EstadoProducto estado);
    
    // NUEVO: Buscar por especie para el catálogo general
    List<ProductosModel> findByEspecieContainingIgnoreCaseAndEstado(String especie, ProductosModel.EstadoProducto estado);
    
    // NUEVO: Productos disponibles ordenados por fecha
    List<ProductosModel> findByEstadoOrderByFechaPublicacionDesc(ProductosModel.EstadoProducto estado);
}