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

import proyecto.demo.pesca_directa.model.UsuariosModel;
import proyecto.demo.pesca_directa.services.AuthService;
import proyecto.demo.pesca_directa.services.UsuariosService;

@RestController
@RequestMapping("/api/usuarios")
@CrossOrigin(origins = "*")
public class UsuariosController {

    private final UsuariosService usuariosService;
    
    @Autowired
    private AuthService authService;

    @Autowired
    public UsuariosController(UsuariosService usuariosService) {
        this.usuariosService = usuariosService;
    }

    @PostMapping("/register")
    public ResponseEntity<?> registrar(@RequestBody UsuariosModel usuario) {
        try {
            UsuariosModel nuevoUsuario = authService.registrar(usuario);
            return ResponseEntity.status(HttpStatus.CREATED).body(nuevoUsuario);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(new ErrorResponse(e.getMessage()));
        }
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

    @GetMapping("/exists/{correo}")
    public ResponseEntity<Boolean> existsUsuarioByCorreo(@PathVariable String correo) {
        return ResponseEntity.ok(usuariosService.existsByCorreo(correo));
    }

    @GetMapping("/pescador/{pescadorId}/perfil")
    public ResponseEntity<UsuariosModel> getPerfilPescador(@PathVariable String pescadorId) {
        UsuariosModel pescador = usuariosService.obtenerPerfilPescador(pescadorId);
        return ResponseEntity.ok(pescador);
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

    static class ErrorResponse {
        private String mensaje;
        
        public ErrorResponse(String mensaje) {
            this.mensaje = mensaje;
        }
        
        public String getMensaje() {
            return mensaje;
        }
        
        public void setMensaje(String mensaje) {
            this.mensaje = mensaje;
        }
    }
}
