package proyecto.demo.pesca_directa.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import proyecto.demo.pesca_directa.model.NotificacionModel;
import proyecto.demo.pesca_directa.model.UsuariosModel;

@Repository
public interface NotificacionRepository extends MongoRepository<NotificacionModel, String> {
    List<NotificacionModel> findByPescadorOrderByFechaCreacionDesc(UsuariosModel pescador);
    List<NotificacionModel> findByPescadorAndLeidaOrderByFechaCreacionDesc(UsuariosModel pescador, Boolean leida);
    Long countByPescadorAndLeida(UsuariosModel pescador, Boolean leida);
}