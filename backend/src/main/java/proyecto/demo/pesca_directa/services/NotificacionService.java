package proyecto.demo.pesca_directa.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import proyecto.demo.pesca_directa.model.NotificacionModel;
import proyecto.demo.pesca_directa.model.PedidosModel;
import proyecto.demo.pesca_directa.model.UsuariosModel;
import proyecto.demo.pesca_directa.repository.NotificacionRepository;

@Service
public class NotificacionService {
    
    @Autowired
    private NotificacionRepository notificacionRepository;
    
    // Crear notificación cuando se hace un nuevo pedido
    public void crearNotificacionNuevoPedido(PedidosModel pedido, UsuariosModel pescador) {
        String mensaje = "Nuevo pedido #" + pedido.getPedidoID() + " de " + 
                        pedido.getCliente().getNombre() + ". Total: $" + pedido.getTotal();
        
        NotificacionModel notificacion = new NotificacionModel(
            pescador, 
            pedido, 
            mensaje, 
            "NUEVO_PEDIDO"
        );
        
        notificacionRepository.save(notificacion);
    }
    
    // Obtener todas las notificaciones de un pescador
    public List<NotificacionModel> obtenerNotificacionesPorPescador(String pescadorId) {
        UsuariosModel pescador = new UsuariosModel();
        pescador.setId(pescadorId);
        return notificacionRepository.findByPescadorOrderByFechaCreacionDesc(pescador);
    }
    
    // Obtener notificaciones no leídas
    public List<NotificacionModel> obtenerNotificacionesNoLeidas(String pescadorId) {
        UsuariosModel pescador = new UsuariosModel();
        pescador.setId(pescadorId);
        return notificacionRepository.findByPescadorAndLeidaOrderByFechaCreacionDesc(pescador, false);
    }
    
    // Contar notificaciones no leídas
    public Long contarNotificacionesNoLeidas(String pescadorId) {
        UsuariosModel pescador = new UsuariosModel();
        pescador.setId(pescadorId);
        return notificacionRepository.countByPescadorAndLeida(pescador, false);
    }
    
    // Marcar notificación como leída
    public NotificacionModel marcarComoLeida(String notificacionId) {
        NotificacionModel notificacion = notificacionRepository.findById(notificacionId)
            .orElseThrow(() -> new RuntimeException("Notificación no encontrada"));
        
        notificacion.setLeida(true);
        return notificacionRepository.save(notificacion);
    }
    
    // Marcar todas las notificaciones de un pescador como leídas
    public void marcarTodasComoLeidas(String pescadorId) {
        UsuariosModel pescador = new UsuariosModel();
        pescador.setId(pescadorId);
        List<NotificacionModel> notificaciones = 
            notificacionRepository.findByPescadorAndLeidaOrderByFechaCreacionDesc(pescador, false);
        
        notificaciones.forEach(n -> n.setLeida(true));
        notificacionRepository.saveAll(notificaciones);
    }
}