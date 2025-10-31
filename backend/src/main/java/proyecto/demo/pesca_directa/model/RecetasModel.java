package proyecto.demo.pesca_directa.model;

import java.util.Date;
import java.util.List;

import org.springframework.data.annotation.Id;

public class RecetasModel {
    @Id
    private String id;
    private String titulo;
    private String especie;
    private String descripcion;
    private List<String> ingredientes;
    private Integer tiempoPreparacion;
    private String dificultad;
    private String fuente; // IA o usuario
    private Date fechaCreacion;
}
