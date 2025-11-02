package proyecto.demo.pesca_directa.services;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import proyecto.demo.pesca_directa.model.ResenaModel;
import proyecto.demo.pesca_directa.repository.ResenaRepository;

@Service
public class ResenaService {

    private final ResenaRepository repo;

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
}