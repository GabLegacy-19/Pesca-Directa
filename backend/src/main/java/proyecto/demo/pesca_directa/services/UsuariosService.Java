package proyecto.demo.pesca_directa.services;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import proyecto.demo.pesca_directa.model.UsuariosModel;
import proyecto.demo.pesca_directa.repository.UsuariosRepository;

@Service
public class UsuariosService {

    private final UsuariosRepository repo;

    @Autowired
    public UsuariosService(UsuariosRepository repo) {
        this.repo = repo;
    }

    public List<UsuariosModel> getAll() {
        return repo.findAll();
    }

    public Optional<UsuariosModel> getById(String id) {
        return repo.findById(id);
    }

    public Optional<UsuariosModel> getByCorreo(String correo) {
        return repo.findByCorreo(correo);
    }

    public UsuariosModel create(UsuariosModel user) {
        if (user.getCorreo() != null && repo.existsByCorreo(user.getCorreo())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Correo ya registrado");
        }
        return repo.save(user);
    }

    public UsuariosModel update(String id, UsuariosModel changes) {
        UsuariosModel existing = repo.findById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Usuario no encontrado"));

        if (changes.getCorreo() != null && !changes.getCorreo().equals(existing.getCorreo())
                && repo.existsByCorreo(changes.getCorreo())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Correo ya registrado");
        }

        if (changes.getNombre() != null) existing.setNombre(changes.getNombre());
        if (changes.getCorreo() != null) existing.setCorreo(changes.getCorreo());
        if (changes.getPassword() != null) existing.setPassword(changes.getPassword());
        if (changes.getTelefono() != null) existing.setTelefono(changes.getTelefono());
        if (changes.getRol() != null) existing.setRol(changes.getRol());
        if (changes.getUbicacion() != null) existing.setUbicacion(changes.getUbicacion());
        if (changes.getExperiencia() != null) existing.setExperiencia(changes.getExperiencia());
        if (changes.getDireccionEnvio() != null) existing.setDireccionEnvio(changes.getDireccionEnvio());
        if (changes.getDistrito() != null) existing.setDistrito(changes.getDistrito());
        if (changes.getTipoEmbarcacion() != null) existing.setTipoEmbarcacion(changes.getTipoEmbarcacion());
        if (changes.getNumeroLicenciaPesca() != null) existing.setNumeroLicenciaPesca(changes.getNumeroLicenciaPesca());

        return repo.save(existing);
    }

    public void deleteById(String id) {
        if (!repo.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Usuario no encontrado");
        }
        repo.deleteById(id);
    }

    public void deleteByCorreo(String correo) {
        if (!repo.existsByCorreo(correo)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Usuario no encontrado");
        }
        repo.deleteByCorreo(correo);
    }

    public boolean existsByCorreo(String correo) {
        return repo.existsByCorreo(correo);
    }

    public List<UsuariosModel> findByRol(String rol) {
        return repo.findByRol(rol);
    }

    public List<UsuariosModel> searchByNombre(String nombre) {
        return repo.findByNombreContainingIgnoreCase(nombre);
    }

    // Obtener perfil completo del pescador
    public UsuariosModel obtenerPerfilPescador(String pescadorId) {
        UsuariosModel usuario = repo.findById(pescadorId)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Pescador no encontrado"));

        if (!"PESCADOR".equals(usuario.getRol())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "El usuario no es pescador");
        }

        return usuario;
    }
}