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
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import proyecto.demo.pesca_directa.model.LoginRequest;
import proyecto.demo.pesca_directa.model.UsuariosModel;
import proyecto.demo.pesca_directa.services.UsuariosService;

@RestController
@RequestMapping("/api/usuarios")
@CrossOrigin(origins = "*")
public class UsuariosController {

    private final UsuariosService usuariosService;

    @Autowired
    public UsuariosController(UsuariosService usuariosService) {
        this.usuariosService = usuariosService;
    }

    @GetMapping
    public ResponseEntity<List<UsuariosModel>> getAllUsuarios() {
        return ResponseEntity.ok(usuariosService.getAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<UsuariosModel> getUsuarioById(@PathVariable String id) {
        return usuariosService.getById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/correo/{correo}")
    public ResponseEntity<UsuariosModel> getUsuarioByCorreo(@PathVariable String correo) {
        return usuariosService.getByCorreo(correo)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/rol/{rol}")
    public ResponseEntity<List<UsuariosModel>> getUsuariosByRol(@PathVariable String rol) {
        List<UsuariosModel> usuarios = usuariosService.findByRol(rol);
        return ResponseEntity.ok(usuarios);
    }

    @GetMapping("/search")
    public ResponseEntity<List<UsuariosModel>> searchUsuariosByNombre(@RequestParam String nombre) {
        List<UsuariosModel> usuarios = usuariosService.searchByNombre(nombre);
        return ResponseEntity.ok(usuarios);
    }

    @PostMapping
    public ResponseEntity<UsuariosModel> createUsuario(@RequestBody UsuariosModel usuario) {
        UsuariosModel nuevoUsuario = usuariosService.create(usuario);
        return ResponseEntity.status(HttpStatus.CREATED).body(nuevoUsuario);
    }

    @PutMapping("/{id}")
    public ResponseEntity<UsuariosModel> updateUsuario(@PathVariable String id, @RequestBody UsuariosModel usuario) {
        UsuariosModel usuarioActualizado = usuariosService.update(id, usuario);
        return ResponseEntity.ok(usuarioActualizado);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUsuario(@PathVariable String id) {
        usuariosService.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/correo/{correo}")
    public ResponseEntity<Void> deleteUsuarioByCorreo(@PathVariable String correo) {
        usuariosService.deleteByCorreo(correo);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/exists/{correo}")
    public ResponseEntity<Boolean> existsUsuarioByCorreo(@PathVariable String correo) {
        return ResponseEntity.ok(usuariosService.existsByCorreo(correo));
    }

    @PostMapping("/login")
    public ResponseEntity<UsuariosModel> login(@RequestBody LoginRequest loginRequest) {
        try {
            UsuariosModel usuario = usuariosService.login(
                loginRequest.getCorreo(), 
                loginRequest.getPassword(), 
                loginRequest.getRol()
            );
            return ResponseEntity.ok(usuario);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }
    }
}
