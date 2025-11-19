package proyecto.demo.pesca_directa.model;

import java.util.Date;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.DBRef;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "resenas")
public class ResenaModel {
    @Id
    private String id;

    @DBRef
    private ProductosModel producto;

    @DBRef
    private UsuariosModel pescador;

    @DBRef
    private UsuariosModel cliente;

    private Integer calificacion;
    private String comentario;
    private Date fecha;
    
    // Constructor vacío necesario para MongoDB
    public ResenaModel() {
        this.fecha = new Date();
    }

    public ResenaModel(String id, ProductosModel producto, UsuariosModel pescador, UsuariosModel cliente, Integer calificacion, String comentario) {
        this.id = id;
        this.producto = producto;
        this.pescador = pescador;
        this.cliente = cliente;
        this.calificacion = calificacion;
        this.comentario = comentario;
        this.fecha = new Date();
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public ProductosModel getProducto() {
        return producto;
    }

    public void setProducto(ProductosModel producto) {
        this.producto = producto;
    }

    public UsuariosModel getPescador() {
        return pescador;
    }

    public void setPescador(UsuariosModel pescador) {
        this.pescador = pescador;
    }

    public UsuariosModel getCliente() {
        return cliente;
    }

    public void setCliente(UsuariosModel cliente) {
        this.cliente = cliente;
    }

    public Integer getCalificacion() {
        return calificacion;
    }

    public void setCalificacion(Integer calificacion) {
        this.calificacion = calificacion;
    }

    public String getComentario() {
        return comentario;
    }

    public void setComentario(String comentario) {
        this.comentario = comentario;
    }

    public Date getFecha() {
        return fecha;
    }

    public void setFecha(Date fecha) {
        this.fecha = fecha;
    }

    
}
