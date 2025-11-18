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
            // Usuario pescador
            UsuariosModel pescador = new UsuariosModel();
            pescador.setNombre("Pescador Prueba");
            pescador.setCorreo("pescador@correo.com");
            pescador.setPassword("123456");
            pescador.setTelefono("999999999");
            pescador.setRol("pescador");
            pescador.setUbicacion("Lima");
            pescador.setExperiencia(5);
            pescador.setFechaRegistro("2024-01-01");
            usuarioRepository.save(pescador);

            // Usuario cliente
            UsuariosModel cliente = new UsuariosModel();
            cliente.setNombre("Cliente Prueba");
            cliente.setCorreo("cliente@correo.com");
            cliente.setPassword("123456");
            cliente.setTelefono("888888888");
            cliente.setRol("cliente");
            cliente.setUbicacion("Callao");
            cliente.setFechaRegistro("2024-01-01");
            usuarioRepository.save(cliente);

            System.out.println("✅ Usuarios de prueba insertados correctamente");
        } else {
            System.out.println("ℹ️ Datos de usuario ya existen, no se insertó nada.");
        }
    }
}
