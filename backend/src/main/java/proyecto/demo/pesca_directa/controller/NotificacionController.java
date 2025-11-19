package proyecto.demo.pesca_directa.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import proyecto.demo.pesca_directa.model.NotificacionModel;
import proyecto.demo.pesca_directa.services.NotificacionService;

@RestController
@RequestMapping("/api/notificaciones")
@CrossOrigin(origins = "*")
public class NotificacionController {
    
    @Autowired
    private NotificacionService notificacionService;
    
    // Obtener todas las notificaciones de un pescador
    @GetMapping("/pescador/{pescadorId}")
    public ResponseEntity<List<NotificacionModel>> obtenerNotificaciones(@PathVariable String pescadorId) {
        List<NotificacionModel> notificaciones = notificacionService.obtenerNotificacionesPorPescador(pescadorId);
        return ResponseEntity.ok(notificaciones);
    }
    
    // Obtener notificaciones no leídas
    @GetMapping("/pescador/{pescadorId}/no-leidas")
    public ResponseEntity<List<NotificacionModel>> obtenerNotificacionesNoLeidas(@PathVariable String pescadorId) {
        List<NotificacionModel> notificaciones = notificacionService.obtenerNotificacionesNoLeidas(pescadorId);
        return ResponseEntity.ok(notificaciones);
    }
    
    // Contar notificaciones no leídas
    @GetMapping("/pescador/{pescadorId}/count-no-leidas")
    public ResponseEntity<Long> contarNotificacionesNoLeidas(@PathVariable String pescadorId) {
        Long count = notificacionService.contarNotificacionesNoLeidas(pescadorId);
        return ResponseEntity.ok(count);
    }
    
    // Marcar notificación como leída
    @PutMapping("/{notificacionId}/marcar-leida")
    public ResponseEntity<NotificacionModel> marcarComoLeida(@PathVariable String notificacionId) {
        NotificacionModel notificacion = notificacionService.marcarComoLeida(notificacionId);
        return ResponseEntity.ok(notificacion);
    }
    
    // Marcar todas como leídas
    @PutMapping("/pescador/{pescadorId}/marcar-todas-leidas")
    public ResponseEntity<String> marcarTodasComoLeidas(@PathVariable String pescadorId) {
        notificacionService.marcarTodasComoLeidas(pescadorId);
        return ResponseEntity.ok("Todas las notificaciones marcadas como leídas");
    }
}