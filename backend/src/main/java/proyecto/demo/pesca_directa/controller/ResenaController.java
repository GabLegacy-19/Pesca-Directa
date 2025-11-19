package proyecto.demo.pesca_directa.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import proyecto.demo.pesca_directa.model.ResenaModel;
import proyecto.demo.pesca_directa.services.ResenaService;

@RestController
@RequestMapping("/api/resenas")
@CrossOrigin(origins = "*")
public class ResenaController {

    private final ResenaService resenaService;

    @Autowired
    public ResenaController(ResenaService resenaService) {
        this.resenaService = resenaService;
    }

    @GetMapping
    public ResponseEntity<List<ResenaModel>> getAllResenas() {
        return ResponseEntity.ok(resenaService.getAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ResenaModel> getResenaById(@PathVariable String id) {
        return resenaService.getById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/producto/{productoId}")
    public ResponseEntity<List<ResenaModel>> getResenasByProducto(@PathVariable String productoId) {
        List<ResenaModel> resenas = resenaService.findByProductoId(productoId);
        return ResponseEntity.ok(resenas);
    }

    @GetMapping("/cliente/{clienteId}")
    public ResponseEntity<List<ResenaModel>> getResenasByCliente(@PathVariable String clienteId) {
        List<ResenaModel> resenas = resenaService.findByClienteId(clienteId);
        return ResponseEntity.ok(resenas);
    }

    // NUEVO: Obtener reseñas de un pescador
    @GetMapping("/pescador/{pescadorId}")
    public ResponseEntity<List<ResenaModel>> getResenasByPescador(@PathVariable String pescadorId) {
        List<ResenaModel> resenas = resenaService.obtenerResenasPorPescador(pescadorId);
        return ResponseEntity.ok(resenas);
    }

    // NUEVO: Obtener promedio de calificación del pescador
    @GetMapping("/pescador/{pescadorId}/promedio")
    public ResponseEntity<PromedioResponse> getPromedioCalificacion(@PathVariable String pescadorId) {
        Double promedio = resenaService.calcularPromedioCalificacionPescador(pescadorId);
        return ResponseEntity.ok(new PromedioResponse(promedio));
    }

    // NUEVO: Obtener estadísticas completas del pescador
    @GetMapping("/pescador/{pescadorId}/estadisticas")
    public ResponseEntity<ResenaService.EstadisticasResenas> getEstadisticas(@PathVariable String pescadorId) {
        ResenaService.EstadisticasResenas stats = resenaService.obtenerEstadisticasResenasPescador(pescadorId);
        return ResponseEntity.ok(stats);
    }

    @GetMapping("/calificacion/{minima}")
    public ResponseEntity<List<ResenaModel>> getResenasByCalificacionMinima(@PathVariable Integer minima) {
        List<ResenaModel> resenas = resenaService.findByCalificacionMin(minima);
        return ResponseEntity.ok(resenas);
    }

    @GetMapping("/producto/{productoId}/recientes")
    public ResponseEntity<List<ResenaModel>> getResenasByProductoOrdenadas(@PathVariable String productoId) {
        List<ResenaModel> resenas = resenaService.findByProductoOrderByFechaDesc(productoId);
        return ResponseEntity.ok(resenas);
    }

    @PostMapping
    public ResponseEntity<ResenaModel> createResena(@RequestBody ResenaModel resena) {
        ResenaModel nuevaResena = resenaService.create(resena);
        return ResponseEntity.status(HttpStatus.CREATED).body(nuevaResena);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ResenaModel> updateResena(@PathVariable String id, @RequestBody ResenaModel resena) {
        ResenaModel resenaActualizada = resenaService.update(id, resena);
        return ResponseEntity.ok(resenaActualizada);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteResena(@PathVariable String id) {
        resenaService.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    // Clase interna para respuesta de promedio
    static class PromedioResponse {
        private Double promedio;

        public PromedioResponse(Double promedio) {
            this.promedio = promedio;
        }

        public Double getPromedio() {
            return promedio;
        }

        public void setPromedio(Double promedio) {
            this.promedio = promedio;
        }
    }
}