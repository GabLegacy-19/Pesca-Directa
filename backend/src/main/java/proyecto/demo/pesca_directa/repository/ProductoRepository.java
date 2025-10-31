package proyecto.demo.pesca_directa.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import proyecto.demo.pesca_directa.model.ProductosModel;
import java.util.List;

public interface ProductoRepository extends MongoRepository<ProductosModel, String> {
    List<ProductosModel> findByPescadorId(String pescadorId);
    List<ProductosModel> findByEstado(ProductosModel.EstadoProducto estado);
}