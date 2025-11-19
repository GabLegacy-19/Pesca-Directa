package proyecto.demo.pesca_directa.services;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import proyecto.demo.pesca_directa.model.UsuariosModel;
import proyecto.demo.pesca_directa.repository.UsuariosRepository;

// Esta clase es solo temporal

@Service
public class AuthService {
    
    @Autowired
    private UsuariosRepository usuariosRepository;
    
    public UsuariosModel registrar(UsuariosModel usuario) {

        if (usuario.getCorreo() != null && usuariosRepository.existsByCorreo(usuario.getCorreo())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Correo ya registrado");
        }
        
        if ("PESCADOR".equals(usuario.getRol())) {
            validarCamposPescador(usuario);
        } else if ("CONSUMIDOR".equals(usuario.getRol())) {
            validarCamposConsumidor(usuario);
        } else {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Rol inválido. Use 'PESCADOR' o 'CONSUMIDOR'");
        }
        
        usuario.setFechaRegistro(LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));
        
        return usuariosRepository.save(usuario);
    }
    
    
    public LoginResponse login(String correo, String password) {
        UsuariosModel usuario = usuariosRepository.findByCorreo(correo)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Credenciales inválidas"));
        
        // TODO: Usar BCrypt cuando implementes Spring Security
        // if (!passwordEncoder.matches(password, usuario.getPassword()))
        if (!usuario.getPassword().equals(password)) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Credenciales inválidas");
        }
        
        // Retornar respuesta con datos del usuario
        return new LoginResponse(
            usuario.getId(),
            usuario.getNombre(),
            usuario.getCorreo(),
            usuario.getRol(),
            "Login exitoso"
        );
    }
    
    
    private void validarCamposPescador(UsuariosModel usuario) {
        if (usuario.getUbicacion() == null || usuario.getUbicacion().isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Región/Ubicación es requerida para pescadores");
        }
        if (usuario.getNumeroLicenciaPesca() == null || usuario.getNumeroLicenciaPesca().isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Número de licencia es requerido para pescadores");
        }
        if (usuario.getTipoEmbarcacion() == null || usuario.getTipoEmbarcacion().isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Tipo de embarcación es requerido para pescadores");
        }
    }
    
    private void validarCamposConsumidor(UsuariosModel usuario) {
        if (usuario.getDireccionEnvio() == null || usuario.getDireccionEnvio().isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Dirección de envío es requerida para consumidores");
        }
        if (usuario.getDistrito() == null || usuario.getDistrito().isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Distrito es requerido para consumidores");
        }
    }
    
    
    public static class LoginResponse {
        private String id;
        private String nombre;
        private String correo;
        private String rol;
        private String mensaje;
        
        public LoginResponse(String id, String nombre, String correo, String rol, String mensaje) {
            this.id = id;
            this.nombre = nombre;
            this.correo = correo;
            this.rol = rol;
            this.mensaje = mensaje;
        }
        
        public String getId() { return id; }
        public void setId(String id) { this.id = id; }
        
        public String getNombre() { return nombre; }
        public void setNombre(String nombre) { this.nombre = nombre; }
        
        public String getCorreo() { return correo; }
        public void setCorreo(String correo) { this.correo = correo; }
        
        public String getRol() { return rol; }
        public void setRol(String rol) { this.rol = rol; }
        
        public String getMensaje() { return mensaje; }
        public void setMensaje(String mensaje) { this.mensaje = mensaje; }
    }
}
