package proyecto.demo.pesca_directa.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import proyecto.demo.pesca_directa.model.ResenaModel;

public interface ResenaRepository extends MongoRepository<ResenaModel, String> {
    List<ResenaModel> findByProducto_Id(String productoId);
    List<ResenaModel> findByCliente_Id(String clienteId);
    List<ResenaModel> findByCalificacionGreaterThanEqual(Integer calificacion);
    List<ResenaModel> findByProducto_IdOrderByFechaDesc(String productoId);
}