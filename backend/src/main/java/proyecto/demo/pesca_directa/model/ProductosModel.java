package proyecto.demo.pesca_directa.model;

import java.util.Date;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.DBRef;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "productos")
public class ProductosModel {
    
    @Id
    private String id;
    private String nombre;
    private String especie;
    private String descripcion;
    private Double precio;
    private Double pesoKg;
    private Integer cantidadDisponible;
    private String fotoUrl;
    private Date fechaPublicacion;
    private EstadoProducto estado;

    public enum EstadoProducto {
        DISPONIBLE,
        AGOTADO,
        VENDIDO
    }

    @DBRef
    private UsuariosModel pescador;

    public ProductosModel() {
        this.fechaPublicacion = new Date();
        this.estado = EstadoProducto.DISPONIBLE;
    }

    public ProductosModel(String nombre, String especie, String descripcion, Double precio, Double pesoKg, Integer cantidadDisponible, String fotoUrl, UsuariosModel pescador) {
        this.nombre = nombre;
        this.especie = especie;
        this.descripcion = descripcion;
        this.precio = precio;
        this.pesoKg = pesoKg;
        this.cantidadDisponible = cantidadDisponible;
        this.fotoUrl = fotoUrl;
        this.fechaPublicacion = new Date();
        this.estado = EstadoProducto.DISPONIBLE;
        this.pescador = pescador;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public String getEspecie() {
        return especie;
    }

    public void setEspecie(String especie) {
        this.especie = especie;
    }

    public String getDescripcion() {
        return descripcion;
    }

    public void setDescripcion(String descripcion) {
        this.descripcion = descripcion;
    }

    public Double getPrecio() {
        return precio;
    }

    public void setPrecio(Double precio) {
        this.precio = precio;
    }

    public Double getPesoKg() {
        return pesoKg;
    }

    public void setPesoKg(Double pesoKg) {
        this.pesoKg = pesoKg;
    }

    public Integer getCantidadDisponible() {
        return cantidadDisponible;
    }

    public void setCantidadDisponible(Integer cantidadDisponible) {
        this.cantidadDisponible = cantidadDisponible;
    }

    public String getFotoUrl() {
        return fotoUrl;
    }

    public void setFotoUrl(String fotoUrl) {
        this.fotoUrl = fotoUrl;
    }

    public Date getFechaPublicacion() {
        return fechaPublicacion;
    }

    public void setFechaPublicacion(Date fechaPublicacion) {
        this.fechaPublicacion = fechaPublicacion;
    }

    public EstadoProducto getEstado() {
        return estado;
    }

    public void setEstado(EstadoProducto estado) {
        this.estado = estado;
    }

    public UsuariosModel getPescador() {
        return pescador;
    }

    public void setPescador(UsuariosModel pescador) {
        this.pescador = pescador;
    }

    

}