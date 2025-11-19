package proyecto.demo.pesca_directa.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import proyecto.demo.pesca_directa.model.ResenaModel;

public interface ResenaRepository extends MongoRepository<ResenaModel, String> {
    List<ResenaModel> findByProducto_Id(String productoId);
    List<ResenaModel> findByCliente_Id(String clienteId);
    
    // NUEVO: Para que el pescador vea SOLO sus reseñas
    List<ResenaModel> findByPescador_Id(String pescadorId);
    List<ResenaModel> findByPescador_IdOrderByFechaDesc(String pescadorId);
    
    // Para calcular promedio de calificación del pescador
    List<ResenaModel> findByPescador_IdAndCalificacionGreaterThanEqual(String pescadorId, Integer calificacion);
    
    List<ResenaModel> findByCalificacionGreaterThanEqual(Integer calificacion);
    List<ResenaModel> findByProducto_IdOrderByFechaDesc(String productoId);
}