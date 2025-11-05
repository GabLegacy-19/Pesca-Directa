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

import proyecto.demo.pesca_directa.model.RecetasModel;
import proyecto.demo.pesca_directa.services.RecetasService;

@RestController
@RequestMapping("/api/recetas")
@CrossOrigin(origins = "*")
public class RecetasController {

    private final RecetasService recetasService;

    @Autowired
    public RecetasController(RecetasService recetasService) {
        this.recetasService = recetasService;
    }

    @GetMapping
    public ResponseEntity<List<RecetasModel>> getAllRecetas() {
        List<RecetasModel> recetas = recetasService.getAllRecetas();
        return ResponseEntity.ok(recetas);
    }

    @GetMapping("/{id}")
    public ResponseEntity<RecetasModel> getRecetaById(@PathVariable String id) {
        return recetasService.getRecetaById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<RecetasModel> createReceta(@RequestBody RecetasModel receta) {
        RecetasModel nuevaReceta = recetasService.createReceta(receta);
        return ResponseEntity.status(HttpStatus.CREATED).body(nuevaReceta);
    }

    @PutMapping("/{id}")
    public ResponseEntity<RecetasModel> updateReceta(@PathVariable String id, @RequestBody RecetasModel receta) {
        try {
            RecetasModel recetaActualizada = recetasService.updateReceta(id, receta);
            return ResponseEntity.ok(recetaActualizada);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteReceta(@PathVariable String id) {
        recetasService.deleteReceta(id);
        return ResponseEntity.noContent().build();
    }
}