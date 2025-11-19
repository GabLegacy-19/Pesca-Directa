package proyecto.demo.pesca_directa.repository;

import java.util.Date;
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
    
    // Buscar pedidos por pescador y estado (acepta string del enum)
    @Query("{'productos.producto.pescador.$id': ?0, 'estado': ?1}")
    List<PedidosModel> findPedidosByPescadorIdAndEstado(String pescadorId, String estado);
    
    // CORREGIR: El enum guarda el valor "ENTREGADO" no "entregado"
    @Query("{'productos.producto.pescador.$id': ?0, 'estado': 'ENTREGADO'}")
    List<PedidosModel> findPedidosEntregadosByPescadorId(String pescadorId);
    
    // Pedidos en un rango de fechas para reportes
    @Query("{'productos.producto.pescador.$id': ?0, 'fecha': {$gte: ?1, $lte: ?2}}")
    List<PedidosModel> findPedidosByPescadorIdAndFechaBetween(String pescadorId, Date desde, Date hasta);
}