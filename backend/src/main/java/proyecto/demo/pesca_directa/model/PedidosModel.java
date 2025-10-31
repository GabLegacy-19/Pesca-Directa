package proyecto.demo.pesca_directa.model;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.util.List;
import java.time.Instant;

@Document(collection = "pedidos")
public class PedidosModel {
    @Id
    private int id;
    private int cliente_id;
    private List<Item> productos;
    private Double total;
    private EstadoPedido estado;
    private Instant fecha_pedido;

    public static class Item {
        private int producto_id;
        private int cantidad_kg;
        private Double subototal;
    }

    public enum EstadoPedido {
        PENDIENTE,
        EN_PROCESO,
        COMPLETADO,
        CANCELADO
    }
}