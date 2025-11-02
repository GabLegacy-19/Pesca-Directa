package proyecto.demo.pesca_directa.model;
import java.util.Date;
import java.util.List;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.DBRef;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "pedidos")
public class PedidosModel {
    @Id
    private String pedidoID;

    @DBRef
    private UsuariosModel cliente; // referencia a usuario

    private List<ItemPedidoModel> productos;
    private Double total;
    private String estado; // pendiente, enviado, entregado
    private Date fecha;
    
    public PedidosModel(String pedidoID, UsuariosModel cliente, List<ItemPedidoModel> productos, Double total, String estado,
            Date fecha) {
        this.pedidoID = pedidoID;
        this.cliente = cliente;
        this.productos = productos;
        this.total = total;
        this.estado = estado;
        this.fecha = fecha;
    }

    public String getPedidoID() {
        return pedidoID;
    }

    public void setPedidoID(String pedidoID) {
        this.pedidoID = pedidoID;
    }

    public UsuariosModel getCliente() {
        return cliente;
    }

    public void setCliente(UsuariosModel cliente) {
        this.cliente = cliente;
    }

    public List<ItemPedidoModel> getProductos() {
        return productos;
    }

    public void setProductos(List<ItemPedidoModel> productos) {
        this.productos = productos;
    }

    public Double getTotal() {
        return total;
    }

    public void setTotal(Double total) {
        this.total = total;
    }

    public String getEstado() {
        return estado;
    }

    public void setEstado(String estado) {
        this.estado = estado;
    }

    public Date getFecha() {
        return fecha;
    }

    public void setFecha(Date fecha) {
        this.fecha = fecha;
    }

    
}