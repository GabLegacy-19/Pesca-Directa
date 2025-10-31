package proyecto.demo.pesca_directa.model;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "usuarios")
public class UsuariosModel {
    private String id;
    private String nombre;
    private String correo;
    private String password;
    private String telefono;
    private String rol;
    private String ubicacion;
    private Integer experiencia;
    private String fechaRegistro;

    //Constructor
    public UsuariosModel(String id, String nombre, String correo, String password, String telefono, String rol,
            String ubicacion, Integer experiencia, String fechaRegistro) {
        this.id = id;
        this.nombre = nombre;
        this.correo = correo;
        this.password = password;
        this.telefono = telefono;
        this.rol = rol;
        this.ubicacion = ubicacion;
        this.experiencia = experiencia;
        this.fechaRegistro = fechaRegistro;
    }

    
}