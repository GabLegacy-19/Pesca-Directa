package proyecto.demo.pesca_directa.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "usuarios")
public class UsuariosModel {
    @Id
    private String id;
    
    // Campos comunes a todos los usuarios
    private String nombre;
    private String correo;
    private String password;
    private String telefono;
    private String rol; // "PESCADOR" o "CONSUMIDOR"
    private String fechaRegistro;

    // Campos específicos para PESCADOR (serán null si es CONSUMIDOR)
    private String ubicacion; // Región o Zona de Pesca Principal
    private Integer experiencia;
    private String tipoEmbarcacion;
    private String numeroLicenciaPesca;

    // Campos específicos para CONSUMIDOR (serán null si es PESCADOR)
    private String direccionEnvio; // Dirección de Envío Principal
    private String distrito; // Distrito/Provincia
    
    public UsuariosModel() {
    }

    public UsuariosModel(String correo, String direccionEnvio, String distrito, Integer experiencia, String fechaRegistro, String id, String nombre, String numeroLicenciaPesca, String password, String rol, String telefono, String tipoEmbarcacion, String ubicacion) {
        this.correo = correo;
        this.direccionEnvio = direccionEnvio;
        this.distrito = distrito;
        this.experiencia = experiencia;
        this.fechaRegistro = fechaRegistro;
        this.id = id;
        this.nombre = nombre;
        this.numeroLicenciaPesca = numeroLicenciaPesca;
        this.password = password;
        this.rol = rol;
        this.telefono = telefono;
        this.tipoEmbarcacion = tipoEmbarcacion;
        this.ubicacion = ubicacion;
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

    public String getCorreo() {
        return correo;
    }

    public void setCorreo(String correo) {
        this.correo = correo;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getTelefono() {
        return telefono;
    }

    public void setTelefono(String telefono) {
        this.telefono = telefono;
    }

    public String getRol() {
        return rol;
    }

    public void setRol(String rol) {
        this.rol = rol;
    }

    public String getFechaRegistro() {
        return fechaRegistro;
    }

    public void setFechaRegistro(String fechaRegistro) {
        this.fechaRegistro = fechaRegistro;
    }

    public String getUbicacion() {
        return ubicacion;
    }

    public void setUbicacion(String ubicacion) {
        this.ubicacion = ubicacion;
    }

    public Integer getExperiencia() {
        return experiencia;
    }

    public void setExperiencia(Integer experiencia) {
        this.experiencia = experiencia;
    }

    public String getTipoEmbarcacion() {
        return tipoEmbarcacion;
    }

    public void setTipoEmbarcacion(String tipoEmbarcacion) {
        this.tipoEmbarcacion = tipoEmbarcacion;
    }

    public String getNumeroLicenciaPesca() {
        return numeroLicenciaPesca;
    }

    public void setNumeroLicenciaPesca(String numeroLicenciaPesca) {
        this.numeroLicenciaPesca = numeroLicenciaPesca;
    }

    public String getDireccionEnvio() {
        return direccionEnvio;
    }

    public void setDireccionEnvio(String direccionEnvio) {
        this.direccionEnvio = direccionEnvio;
    }

    public String getDistrito() {
        return distrito;
    }

    public void setDistrito(String distrito) {
        this.distrito = distrito;
    }

}