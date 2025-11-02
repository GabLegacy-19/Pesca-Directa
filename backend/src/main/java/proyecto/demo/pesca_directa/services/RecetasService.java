package proyecto.demo.pesca_directa.services;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import proyecto.demo.pesca_directa.model.RecetasModel;
import proyecto.demo.pesca_directa.repository.RecetasRepository;

@Service
public class RecetasService {
    private final RecetasRepository recetasRepository;

    public RecetasService(RecetasRepository recetasRepository) {
        this.recetasRepository = recetasRepository;
    }

     public List<RecetasModel> getAllRecetas() {
        return recetasRepository.findAll();
    }

    public Optional<RecetasModel> getRecetaById(String id) {
        return recetasRepository.findById(id);
    }

    public RecetasModel createReceta(RecetasModel receta) {
        return recetasRepository.save(receta);
    }

    public RecetasModel updateReceta(String id, RecetasModel receta){
        RecetasModel existeReceta = recetasRepository.findById(id)
            .orElseThrow(() -> new IllegalArgumentException("Receta no encontrada con id: " + id));
        
        receta.setId(existeReceta.getId());
        return recetasRepository.save(receta);

    }
    public void deleteReceta(String id) {
        recetasRepository.deleteById(id);
    }

}
