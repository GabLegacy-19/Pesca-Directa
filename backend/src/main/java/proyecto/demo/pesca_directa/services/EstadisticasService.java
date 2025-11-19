package proyecto.demo.pesca_directa.services;

import java.util.Date;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import proyecto.demo.pesca_directa.model.ItemPedidoModel;
import proyecto.demo.pesca_directa.model.PedidosModel;
import proyecto.demo.pesca_directa.repository.PedidosRepository;

@Service
public class EstadisticasService {
    
    @Autowired
    private PedidosRepository pedidosRepository;
    
    @Autowired
    private ResenaService resenaService;
    
    // Obtener resumen completo del pescador
    public ResumenPescador obtenerResumenPescador(String pescadorId) {
        ResumenPescador resumen = new ResumenPescador();
        
        // Pedidos entregados
        List<PedidosModel> pedidosEntregados = pedidosRepository.findPedidosEntregadosByPescadorId(pescadorId);
        
        resumen.totalVentas = pedidosEntregados.size();
        resumen.gananciaTotal = calcularGananciasTotal(pedidosEntregados, pescadorId);
        
        // Pedidos pendientes
        List<PedidosModel> pedidosPendientes = pedidosRepository.findPedidosByPescadorIdAndEstado(pescadorId, "pendiente");
        resumen.pedidosPendientes = pedidosPendientes.size();
        
        // Promedio de calificación
        resumen.promedioCalificacion = resenaService.calcularPromedioCalificacionPescador(pescadorId);
        resumen.totalResenas = resenaService.obtenerResenasPorPescador(pescadorId).size();
        
        return resumen;
    }
    
    // Calcular ganancias en un rango de fechas
    public Double calcularGananciasRango(String pescadorId, Date desde, Date hasta) {
        List<PedidosModel> pedidos = pedidosRepository.findPedidosByPescadorIdAndFechaBetween(pescadorId, desde, hasta);
        return calcularGananciasTotal(pedidos, pescadorId);
    }
    
    // Calcular ganancias totales de un pescador en pedidos entregados
    private Double calcularGananciasTotal(List<PedidosModel> pedidos, String pescadorId) {
        double total = 0.0;
        
        for (PedidosModel pedido : pedidos) {
            for (ItemPedidoModel item : pedido.getProductos()) {
                // Solo contar productos del pescador específico
                if (item.getProducto().getPescador().getId().equals(pescadorId)) {
                    total += item.getSubtotal();
                }
            }
        }
        
        return Math.round(total * 100.0) / 100.0;
    }
    
    // Clase para el resumen
    public static class ResumenPescador {
        public int totalVentas;
        public double gananciaTotal;
        public int pedidosPendientes;
        public double promedioCalificacion;
        public int totalResenas;
    }
}
