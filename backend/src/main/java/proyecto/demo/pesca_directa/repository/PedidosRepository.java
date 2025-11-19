package proyecto.demo.pesca_directa.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import org.springframework.stereotype.Repository;

import proyecto.demo.pesca_directa.model.PedidosModel;
import proyecto.demo.pesca_directa.model.UsuariosModel;

@Repository
public interface PedidosRepository extends MongoRepository<PedidosModel, String> {
    List<PedidosModel> findByCliente(UsuariosModel cliente);
    
    // Buscar pedidos que contengan productos de un pescador específico
    @Query("{'productos.producto.pescador.$id': ?0}")
    List<PedidosModel> findPedidosByPescadorId(String pescadorId);
    
    // Buscar pedidos por pescador y estado
    @Query("{'productos.producto.pescador.$id': ?0, 'estado': ?1}")
    List<PedidosModel> findPedidosByPescadorIdAndEstado(String pescadorId, String estado);
}