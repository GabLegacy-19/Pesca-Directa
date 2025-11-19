package proyecto.demo.pesca_directa.model;

import java.util.Date;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.DBRef;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "notificaciones")
public class NotificacionModel {
    @Id
    private String id;
    
    @DBRef
    private UsuariosModel pescador;
    
    @DBRef
    private PedidosModel pedido;
    
    private String mensaje;
    private Boolean leida;
    private Date fechaCreacion;
    private String tipo; // "NUEVO_PEDIDO", "PEDIDO_ACTUALIZADO"
    
    public NotificacionModel() {
        this.fechaCreacion = new Date();
        this.leida = false;
    }
    
    public NotificacionModel(UsuariosModel pescador, PedidosModel pedido, String mensaje, String tipo) {
        this.pescador = pescador;
        this.pedido = pedido;
        this.mensaje = mensaje;
        this.tipo = tipo;
        this.fechaCreacion = new Date();
        this.leida = false;
    }

    // Getters y Setters
    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public UsuariosModel getPescador() {
        return pescador;
    }

    public void setPescador(UsuariosModel pescador) {
        this.pescador = pescador;
    }

    public PedidosModel getPedido() {
        return pedido;
    }

    public void setPedido(PedidosModel pedido) {
        this.pedido = pedido;
    }

    public String getMensaje() {
        return mensaje;
    }

    public void setMensaje(String mensaje) {
        this.mensaje = mensaje;
    }

    public Boolean getLeida() {
        return leida;
    }

    public void setLeida(Boolean leida) {
        this.leida = leida;
    }

    public Date getFechaCreacion() {
        return fechaCreacion;
    }

    public void setFechaCreacion(Date fechaCreacion) {
        this.fechaCreacion = fechaCreacion;
    }

    public String getTipo() {
        return tipo;
    }

    public void setTipo(String tipo) {
        this.tipo = tipo;
    }
}
