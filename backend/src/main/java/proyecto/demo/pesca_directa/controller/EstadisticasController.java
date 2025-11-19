package proyecto.demo.pesca_directa.controller;

import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.Date;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import proyecto.demo.pesca_directa.services.EstadisticasService;

@RestController
@RequestMapping("/api/estadisticas")
@CrossOrigin(origins = "*")
public class EstadisticasController {
    
    @Autowired
    private EstadisticasService estadisticasService;
    
    // Obtener resumen completo del pescador
    @GetMapping("/pescador/{pescadorId}/resumen")
    public ResponseEntity<EstadisticasService.ResumenPescador> obtenerResumen(@PathVariable String pescadorId) {
        EstadisticasService.ResumenPescador resumen = estadisticasService.obtenerResumenPescador(pescadorId);
        return ResponseEntity.ok(resumen);
    }
    
    // Calcular ganancias en un rango de fechas
    @GetMapping("/pescador/{pescadorId}/ganancias")
    public ResponseEntity<GananciasResponse> calcularGanancias(
            @PathVariable String pescadorId,
            @RequestParam String desde,
            @RequestParam String hasta) throws ParseException {
        
        SimpleDateFormat formatter = new SimpleDateFormat("yyyy-MM-dd");
        Date fechaDesde = formatter.parse(desde);
        Date fechaHasta = formatter.parse(hasta);
        
        Double ganancias = estadisticasService.calcularGananciasRango(pescadorId, fechaDesde, fechaHasta);
        return ResponseEntity.ok(new GananciasResponse(ganancias, desde, hasta));
    }
    
    // Clase interna para la respuesta de ganancias
    static class GananciasResponse {
        private Double total;
        private String desde;
        private String hasta;
        
        public GananciasResponse(Double total, String desde, String hasta) {
            this.total = total;
            this.desde = desde;
            this.hasta = hasta;
        }
        
        public Double getTotal() { return total; }
        public void setTotal(Double total) { this.total = total; }
        
        public String getDesde() { return desde; }
        public void setDesde(String desde) { this.desde = desde; }
        
        public String getHasta() { return hasta; }
        public void setHasta(String hasta) { this.hasta = hasta; }
    }
}