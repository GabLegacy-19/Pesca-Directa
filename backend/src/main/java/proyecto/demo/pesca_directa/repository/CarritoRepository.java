package proyecto.demo.pesca_directa.repository;

import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;

import proyecto.demo.pesca_directa.model.CarritoModel;
import proyecto.demo.pesca_directa.model.UsuariosModel;

public interface CarritoRepository extends MongoRepository<CarritoModel, String> {
    Optional<CarritoModel> findByCliente(UsuariosModel cliente);
}