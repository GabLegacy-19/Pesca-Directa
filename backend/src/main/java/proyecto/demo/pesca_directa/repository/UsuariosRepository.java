package proyecto.demo.pesca_directa.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;

import proyecto.demo.pesca_directa.model.UsuariosModel;

public interface UsuariosRepository extends MongoRepository<UsuariosModel, String> {
    Optional<UsuariosModel> findByCorreo(String correo); // Login
    boolean existsByCorreo(String correo); // Validación registro
    List<UsuariosModel> findByRol(String rol); // Listar pescadores/consumidores
    List<UsuariosModel> findByNombreContainingIgnoreCase(String nombre);
    void deleteByCorreo(String correo);
}