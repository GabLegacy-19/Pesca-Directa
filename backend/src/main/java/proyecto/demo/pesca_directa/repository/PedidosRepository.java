package proyecto.demo.pesca_directa.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import proyecto.demo.pesca_directa.model.PedidosModel;

public interface PedidosRepository extends MongoRepository<PedidosModel, String> {
    List<PedidosModel> findByPedidoID(String pedidoID);
}