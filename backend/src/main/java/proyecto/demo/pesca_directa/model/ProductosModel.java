package proyecto.demo.pesca_directa.model;
import java.util.Date;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "productos")
public class ProductosModel {
    
    @Id
    private String id;
    private String nombre;
    private String especie;
    private String descripcion;
    private Double precio;
    private Double peso_kg;
    private String foto_url;
    private Date fecha_publicacion;
    private EstadoProducto estado;
    private String pescador_id;  // Referencia al ID del pescador

    // Enum para el estado
    public enum EstadoProducto {
        DISPONIBLE,
        VENDIDO
    }

    // Constructor
    public ProductosModel() {
        this.fecha_publicacion = new Date();
        this.estado = EstadoProducto.DISPONIBLE;
    }

    // Getters y Setters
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

    public Double getPeso_kg() {
        return peso_kg;
    }

    public void setPeso_kg(Double peso_kg) {
        this.peso_kg = peso_kg;
    }

    public String getFoto_url() {
        return foto_url;
    }

    public void setFoto_url(String foto_url) {
        this.foto_url = foto_url;
    }

    public Date getFecha_publicacion() {
        return fecha_publicacion;
    }

    public void setFecha_publicacion(Date fecha_publicacion) {
        this.fecha_publicacion = fecha_publicacion;
    }

    public EstadoProducto getEstado() {
        return estado;
    }

    public void setEstado(EstadoProducto estado) {
        this.estado = estado;
    }

    public String getPescador_id() {
        return pescador_id;
    }

    public void setPescador_id(String pescador_id) {
        this.pescador_id = pescador_id;
    }
}