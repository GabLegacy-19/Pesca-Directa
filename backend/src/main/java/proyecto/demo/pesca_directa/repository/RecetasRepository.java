package proyecto.demo.pesca_directa.repository;

import java.util.Date;
import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;
import proyecto.demo.pesca_directa.model.RecetasModel;

public interface RecetasRepository extends MongoRepository<RecetasModel, String> {
    List<RecetasModel> findByTituloContainingIgnoreCase(String titulo);
    List<RecetasModel> findByEspecieIgnoreCase(String especie);
    List<RecetasModel> findByFuenteIgnoreCase(String fuente);
    List<RecetasModel> findByDificultadIgnoreCase(String dificultad);
    List<RecetasModel> findByFechaCreacionBetween(Date desde, Date hasta);
}