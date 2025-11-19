package proyecto.demo.pesca_directa.services;

import java.util.Date;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import proyecto.demo.pesca_directa.model.ProductosModel;
import proyecto.demo.pesca_directa.model.ResenaModel;
import proyecto.demo.pesca_directa.repository.ProductoRepository;
import proyecto.demo.pesca_directa.repository.ResenaRepository;
import proyecto.demo.pesca_directa.repository.UsuariosRepository;

@Service
public class ResenaService {

    private final ResenaRepository repo;
    
    @Autowired
    private ProductoRepository productoRepository;
    
    @Autowired
    private UsuariosRepository usuariosRepository;

    @Autowired
    public ResenaService(ResenaRepository repo) {
        this.repo = repo;
    }

    public List<ResenaModel> getAll() {
        return repo.findAll();
    }

    public Optional<ResenaModel> getById(String id) {
        return repo.findById(id);
    }

    public ResenaModel create(ResenaModel resena) {
        if (resena.getProducto() == null || resena.getCliente() == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Producto y cliente son requeridos");
        }
        if (resena.getCalificacion() != null) {
            int cal = resena.getCalificacion();
            if (cal < 0 || cal > 5) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Calificación válida 0-5");
            }
        }
        
        // NUEVO: Asignar automáticamente el pescador desde el producto
        ProductosModel producto = productoRepository.findById(resena.getProducto().getId())
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Producto no encontrado"));
        
        resena.setPescador(producto.getPescador());
        resena.setFecha(new Date());
        
        return repo.save(resena);
    }

    public ResenaModel update(String id, ResenaModel changes) {
        ResenaModel existing = repo.findById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Reseña no encontrada"));

        if (changes.getProducto() != null) existing.setProducto(changes.getProducto());
        if (changes.getCliente() != null) existing.setCliente(changes.getCliente());
        if (changes.getCalificacion() != null) existing.setCalificacion(changes.getCalificacion());
        if (changes.getComentario() != null) existing.setComentario(changes.getComentario());
        if (changes.getFecha() != null) existing.setFecha(changes.getFecha());

        return repo.save(existing);
    }

    public void deleteById(String id) {
        if (!repo.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Reseña no encontrada");
        }
        repo.deleteById(id);
    }

    public List<ResenaModel> findByProductoId(String productoId) {
        return repo.findByProducto_Id(productoId);
    }

    public List<ResenaModel> findByClienteId(String clienteId) {
        return repo.findByCliente_Id(clienteId);
    }

    public List<ResenaModel> findByCalificacionMin(Integer min) {
        return repo.findByCalificacionGreaterThanEqual(min);
    }

    public List<ResenaModel> findByProductoOrderByFechaDesc(String productoId) {
        return repo.findByProducto_IdOrderByFechaDesc(productoId);
    }

    // NUEVO: Obtener reseñas de un pescador específico
    public List<ResenaModel> obtenerResenasPorPescador(String pescadorId) {
        return repo.findByPescador_IdOrderByFechaDesc(pescadorId);
    }

    // NUEVO: Calcular promedio de calificación del pescador
    public Double calcularPromedioCalificacionPescador(String pescadorId) {
        List<ResenaModel> resenas = repo.findByPescador_Id(pescadorId);
        
        if (resenas.isEmpty()) {
            return 0.0;
        }
        
        double suma = resenas.stream()
            .mapToInt(ResenaModel::getCalificacion)
            .average()
            .orElse(0.0);
        
        return Math.round(suma * 100.0) / 100.0; // Redondear a 2 decimales
    }

    // NUEVO: Obtener estadísticas de reseñas del pescador
    public EstadisticasResenas obtenerEstadisticasResenasPescador(String pescadorId) {
        List<ResenaModel> resenas = repo.findByPescador_Id(pescadorId);
        
        EstadisticasResenas stats = new EstadisticasResenas();
        stats.totalResenas = resenas.size();
        stats.promedioCalificacion = calcularPromedioCalificacionPescador(pescadorId);
        
        // Contar por calificación
        stats.calificacion5 = (int) resenas.stream().filter(r -> r.getCalificacion() == 5).count();
        stats.calificacion4 = (int) resenas.stream().filter(r -> r.getCalificacion() == 4).count();
        stats.calificacion3 = (int) resenas.stream().filter(r -> r.getCalificacion() == 3).count();
        stats.calificacion2 = (int) resenas.stream().filter(r -> r.getCalificacion() == 2).count();
        stats.calificacion1 = (int) resenas.stream().filter(r -> r.getCalificacion() == 1).count();
        
        return stats;
    }

    // Clase interna para estadísticas
    public static class EstadisticasResenas {
        public int totalResenas;
        public double promedioCalificacion;
        public int calificacion5;
        public int calificacion4;
        public int calificacion3;
        public int calificacion2;
        public int calificacion1;
    }
}