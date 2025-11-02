package proyecto.demo.pesca_directa.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import proyecto.demo.pesca_directa.model.UsuariosModel;
import proyecto.demo.pesca_directa.repository.UsuariosRepository;

@Component
public class DataSeeder implements CommandLineRunner {

    private final UsuariosRepository usuarioRepository;

    public DataSeeder(UsuariosRepository usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    @Override
    public void run(String... args) {
        if (usuarioRepository.count() == 0) {
            UsuariosModel u = new UsuariosModel();
            u.setNombre("Pescador Prueba");
            u.setCorreo("pescador@correo.com");
            u.setPassword("123456");
            u.setTelefono("999999999");
            u.setRol("pescador");
            u.setUbicacion("Lima");
            u.setExperiencia(5);
            u.setFechaRegistro("2024-01-01");
            usuarioRepository.save(u);

            System.out.println("✅ Usuario de prueba insertado correctamente");
        } else {
            System.out.println("ℹ️ Datos de usuario ya existen, no se insertó nada.");
        }
    }
}
