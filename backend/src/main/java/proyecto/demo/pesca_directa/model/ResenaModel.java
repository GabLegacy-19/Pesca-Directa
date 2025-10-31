package proyecto.demo.pesca_directa.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.util.Date;

@Document(collection = "resenas")
public class ResenaModel {
    
    @Id
    private String id;
    
    private String producto_id;
    private String cliente_id;
    private Integer calificacion;
    private String comentario;
    private Date fecha;

    // Constructor con fecha automática
    public ResenaModel() {
        this.fecha = new Date();
    }

    // Constructor completo
    public ResenaModel(String producto_id, String cliente_id, Integer calificacion, String comentario) {
        this.producto_id = producto_id;
        this.cliente_id = cliente_id;
        this.calificacion = calificacion;
        this.comentario = comentario;
        this.fecha = new Date();
    }

    
}
