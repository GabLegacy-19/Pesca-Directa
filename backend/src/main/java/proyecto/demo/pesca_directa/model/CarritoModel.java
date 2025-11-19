package proyecto.demo.pesca_directa.model;

import java.util.ArrayList;
import java.util.Date;
import java.util.List;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.DBRef;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "carritos")
public class CarritoModel {
    @Id
    private String id;
    
    @DBRef
    private UsuariosModel cliente;
    
    private List<ItemPedidoModel> items;
    private Double total;
    private Date fechaActualizacion;
    
    public CarritoModel() {
        this.items = new ArrayList<>();
        this.total = 0.0;
        this.fechaActualizacion = new Date();
    }
    
    public void agregarItem(ItemPedidoModel item) {
        this.items.add(item);
        calcularTotal();
    }
    
    public void calcularTotal() {
        this.total = items.stream()
            .mapToDouble(ItemPedidoModel::getSubtotal)
            .sum();
        this.fechaActualizacion = new Date();
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public UsuariosModel getCliente() {
        return cliente;
    }

    public void setCliente(UsuariosModel cliente) {
        this.cliente = cliente;
    }

    public List<ItemPedidoModel> getItems() {
        return items;
    }

    public void setItems(List<ItemPedidoModel> items) {
        this.items = items;
    }

    public Double getTotal() {
        return total;
    }

    public void setTotal(Double total) {
        this.total = total;
    }

    public Date getFechaActualizacion() {
        return fechaActualizacion;
    }

    public void setFechaActualizacion(Date fechaActualizacion) {
        this.fechaActualizacion = fechaActualizacion;
    }

}
