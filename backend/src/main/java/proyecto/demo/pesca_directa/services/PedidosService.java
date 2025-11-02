package proyecto.demo.pesca_directa.services;

import java.util.Date;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import proyecto.demo.pesca_directa.model.PedidosModel;
import proyecto.demo.pesca_directa.repository.PedidosRepository;

@Service
public class PedidosService {

    private final PedidosRepository repo;

    @Autowired
    public PedidosService(PedidosRepository repo) {
        this.repo = repo;
    }

    public List<PedidosModel> getAll() {
        return repo.findAll();
    }

    public Optional<PedidosModel> getById(String id) {
        return repo.findById(id);
    }

    public PedidosModel create(PedidosModel pedido) {
        if (pedido.getCliente() == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Cliente es requerido");
        }
        if (pedido.getProductos() == null || pedido.getProductos().isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "El pedido debe contener al menos un producto");
        }
        if (pedido.getTotal() == null || pedido.getTotal() < 0) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Total inválido");
        }
        if (pedido.getFecha() == null) {
            pedido.setFecha(new Date());
        }
        return repo.save(pedido);
    }

    public PedidosModel update(String id, PedidosModel changes) {
        PedidosModel existing = repo.findById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Pedido no encontrado"));

        if (changes.getCliente() != null) existing.setCliente(changes.getCliente());
        if (changes.getProductos() != null) existing.setProductos(changes.getProductos());
        if (changes.getTotal() != null) existing.setTotal(changes.getTotal());
        if (changes.getEstado() != null) existing.setEstado(changes.getEstado());
        if (changes.getFecha() != null) existing.setFecha(changes.getFecha());

        existing.setPedidoID(existing.getPedidoID());

        return repo.save(existing);
    }

    public void deleteById(String id) {
        if (!repo.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Pedido no encontrado");
        }
        repo.deleteById(id);
    }

    public List<PedidosModel> findByPedidoID(String pedidoID) {
        return repo.findByPedidoID(pedidoID);
    }

    public List<PedidosModel> findByClienteId(String clienteId) {
        return repo.findAll().stream()
            .filter(p -> p.getCliente() != null && clienteId.equals(p.getCliente().getId()))
            .collect(Collectors.toList());
    }

    public List<PedidosModel> findByEstado(String estado) {
        return repo.findAll().stream()
            .filter(p -> p.getEstado() != null && p.getEstado().equalsIgnoreCase(estado))
            .collect(Collectors.toList());
    }
}